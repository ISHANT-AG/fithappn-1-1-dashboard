"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { coach } from "@/content/site";
import { demo } from "@/content/demo";
import { Alert, ArrowRight, Calendar, Check, Close, Spinner } from "@/components/icons";
import { EASE_OUT } from "@/components/motion";
import { Field, inputA11y, inputCls } from "@/components/registration/fields";
import { useRegistration } from "@/components/registration/RegistrationProvider";
import { trackFormStart, trackLeadSubmitted, trackRegistrationConfirmed } from "@/lib/analytics";
import {
  AGE_RANGES,
  BOOKED_ORIGIN_KEY,
  BOOKED_PATH,
  BOOKED_SLOT_KEY,
  PROFESSIONS,
  sampleSlots,
  slotLabel,
  submitBooking,
  validateDetails,
  type DetailsErrors,
  type DetailsField,
  type DetailsValues,
  type SlotDay,
} from "@/lib/booking";

const FORM_NAME = "one_to_one_booking";
const EMPTY: DetailsValues = { name: "", email: "", phone: "", age: "", profession: "", consent: false };
const ORDER: DetailsField[] = ["name", "email", "phone", "age", "profession", "consent"];
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Step = "details" | "slot" | "done";
type Status = "idle" | "submitting" | "error";

/**
 * Two-step booking for the private 1:1 session (mirrors /ggl-demo/book):
 * 1. Your details  2. Pick a date and time  → confirmation page.
 * Front-end only: nothing is sent or stored (see src/lib/booking.ts).
 */
export function BookingDialog() {
  const { isOpen, close, openerRef } = useRegistration();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>("details");
  const [values, setValues] = useState<DetailsValues>(EMPTY);
  const [errors, setErrors] = useState<DetailsErrors>({});
  const [touched, setTouched] = useState<Partial<Record<DetailsField, boolean>>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [days, setDays] = useState<SlotDay[]>([]);
  const [dayKey, setDayKey] = useState("");
  const [slot, setSlot] = useState("");
  const [slotError, setSlotError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const submittingRef = useRef(false);
  const startedRef = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const uid = useId();
  const fid = (k: string) => `${uid}-${k}`;

  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target only exists after hydration
  useEffect(() => setMounted(true), []);

  const goToBooked = useCallback(() => {
    try {
      sessionStorage.setItem(BOOKED_ORIGIN_KEY, `${window.location.pathname}${window.location.search}`);
      if (slot) sessionStorage.setItem(BOOKED_SLOT_KEY, slot);
    } catch {
      /* ignore */
    }
    router.push(BOOKED_PATH);
  }, [router, slot]);

  const requestClose = useCallback(() => {
    if (submittingRef.current) return;
    close();
  }, [close]);

  // Slots are built on open, in the browser, so "tomorrow" is always relative to now.
  useEffect(() => {
    if (!isOpen || days.length) return;
    const d = sampleSlots();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dates depend on the visitor's clock
    setDays(d);
    setDayKey(d[0]?.key ?? "");
  }, [isOpen, days.length]);

  // Inert background, scroll lock, focus in and back out.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.getElementById("page-root");
    const opener = openerRef.current;
    const prev = document.documentElement.style.overflow;
    root?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus());
    return () => {
      cancelAnimationFrame(raf);
      root?.removeAttribute("inert");
      document.documentElement.style.overflow = prev;
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen, openerRef]);

  // Escape + focus trap.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null || n === document.activeElement,
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panelRef.current.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, requestClose]);

  // Move focus to each new step's heading; continue to the confirmation page when done.
  useEffect(() => {
    if (step === "slot") requestAnimationFrame(() => stepHeadingRef.current?.focus());
    if (step !== "done") return;
    doneRef.current?.focus();
    const t = window.setTimeout(goToBooked, 1800);
    return () => window.clearTimeout(t);
  }, [step, goToBooked]);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackFormStart(FORM_NAME); // structural event only, never field values
  };
  const refresh = (next: DetailsValues, keys: DetailsField[]) => {
    const found = validateDetails(next);
    setErrors((prev) => {
      const out = { ...prev };
      for (const k of keys) out[k] = found[k];
      return out;
    });
  };
  const setField = (k: Exclude<DetailsField, "consent">, v: string) => {
    markStarted();
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k] || showSummary) refresh(next, [k]);
  };
  const onBlur = (k: DetailsField) => {
    setTouched((t) => ({ ...t, [k]: true }));
    refresh(values, [k]);
  };

  const onNext = (e: FormEvent) => {
    e.preventDefault();
    const found = validateDetails(values);
    setErrors(found);
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])));
    if (Object.keys(found).length) {
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    setStep("slot");
  };

  const onConfirm = async () => {
    if (submittingRef.current) return;
    if (!slot) {
      setSlotError("Choose a time for your session.");
      return;
    }
    submittingRef.current = true;
    setStatus("submitting");
    const result = await submitBooking(values, slot);
    submittingRef.current = false;
    if (result.ok) {
      trackLeadSubmitted();
      trackRegistrationConfirmed(FORM_NAME);
      setStatus("idle");
      setStep("done");
    } else {
      setStatus("error");
    }
  };

  const day = useMemo(() => days.find((d) => d.key === dayKey), [days, dayKey]);
  const errorList = ORDER.filter((k) => errors[k]);
  const stepIndex = step === "details" ? 0 : 1;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/65 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) requestClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative flex max-h-[100dvh] w-full flex-col overflow-hidden rounded-t-[var(--radius-lg)] bg-surface shadow-2xl sm:max-h-[min(92dvh,880px)] sm:max-w-[36rem] sm:rounded-[var(--radius-lg)]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <div className="h-1.5 w-full shrink-0 bg-accent" aria-hidden="true" />
            <div className="shrink-0 border-b border-line px-5 pb-4 pt-5 sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-accent">{demo.name}</p>
                  <h2 id={titleId} className="display mt-1 text-[2rem] text-ink sm:text-[2.25rem]">
                    Book your free 1:1 session
                  </h2>
                  <p className="mt-2 text-[0.95rem] leading-snug text-ink-muted">
                    With {coach.name}. {demo.ctaNote}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={requestClose}
                  disabled={status === "submitting"}
                  className="-mr-2 -mt-1 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-sunk disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Close booking form"
                >
                  <Close className="size-6" />
                </button>
              </div>
              {step !== "done" ? (
                <ol className="mt-4 grid grid-cols-2 gap-2" aria-label="Booking steps">
                  {["Your details", "Pick a time"].map((label, i) => (
                    <li key={label} aria-current={i === stepIndex ? "step" : undefined}>
                      <span
                        className={`block h-1 rounded-full transition-colors duration-300 ${i <= stepIndex ? "bg-accent" : "bg-line"}`}
                        aria-hidden="true"
                      />
                      <span className={`mt-1.5 block text-xs font-semibold uppercase tracking-[0.12em] ${i === stepIndex ? "text-ink" : "text-ink-subtle"}`}>
                        {i + 1}. {label}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-7">
              <AnimatePresence mode="wait" initial={false}>
                {step === "details" ? (
                  <motion.form
                    key="details"
                    noValidate
                    onSubmit={onNext}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    {showSummary && errorList.length > 0 ? (
                      <div
                        ref={summaryRef}
                        tabIndex={-1}
                        role="alert"
                        aria-labelledby={`${uid}-summary`}
                        className="mb-5 rounded-[var(--radius-md)] border border-danger/40 bg-surface-accent-tint p-4 outline-none"
                      >
                        <p id={`${uid}-summary`} className="flex items-center gap-2 font-semibold text-danger">
                          <Alert className="size-5" /> Please check {errorList.length === 1 ? "1 field" : `${errorList.length} fields`}
                        </p>
                        <ul className="mt-2 space-y-1 pl-7 text-[0.95rem]">
                          {errorList.map((k) => (
                            <li key={k}>
                              <a href={`#${fid(k)}`} className="text-danger underline underline-offset-2">
                                {errors[k]}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <fieldset className="grid gap-4">
                      <legend className="sr-only">Your details</legend>
                      <p className="-mt-1 text-sm text-ink-muted">
                        Fields marked <span className="text-accent">*</span> are required.
                      </p>
                      <Field id={fid("name")} label="Name" required error={errors.name}>
                        <input
                          id={fid("name")}
                          data-autofocus
                          name="name"
                          autoComplete="name"
                          placeholder="Enter your name"
                          value={values.name}
                          onChange={(e) => setField("name", e.target.value)}
                          onBlur={() => onBlur("name")}
                          {...inputA11y(fid("name"), errors.name, true)}
                          className={inputCls(!!errors.name)}
                        />
                      </Field>
                      <Field id={fid("email")} label="Email address" required error={errors.email}>
                        <input
                          id={fid("email")}
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder="your@email.com"
                          value={values.email}
                          onChange={(e) => setField("email", e.target.value)}
                          onBlur={() => onBlur("email")}
                          {...inputA11y(fid("email"), errors.email, true)}
                          className={inputCls(!!errors.email)}
                        />
                      </Field>
                      <Field
                        id={fid("phone")}
                        label="WhatsApp number"
                        required
                        error={errors.phone}
                        hint="We’ll send your session confirmation and Meet link here."
                      >
                        <div className="flex gap-2">
                          <span className="inline-flex min-h-12 shrink-0 items-center rounded-[var(--radius-sm)] border border-line-strong bg-surface-alt px-3 font-semibold text-ink" aria-hidden="true">
                            +91
                          </span>
                          <input
                            id={fid("phone")}
                            name="phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            placeholder="98765 43210"
                            value={values.phone}
                            onChange={(e) => setField("phone", e.target.value)}
                            onBlur={() => onBlur("phone")}
                            {...inputA11y(fid("phone"), errors.phone, true, true)}
                            className={inputCls(!!errors.phone)}
                          />
                        </div>
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field id={fid("age")} label="Age" required error={errors.age}>
                          <select
                            id={fid("age")}
                            name="age"
                            value={values.age}
                            onChange={(e) => setField("age", e.target.value)}
                            onBlur={() => onBlur("age")}
                            {...inputA11y(fid("age"), errors.age, true)}
                            className={`${inputCls(!!errors.age)} select-native`}
                          >
                            <option value="">Select age range</option>
                            {AGE_RANGES.map((a) => (
                              <option key={a} value={a}>
                                {a}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field id={fid("profession")} label="Profession" required error={errors.profession}>
                          <select
                            id={fid("profession")}
                            name="profession"
                            value={values.profession}
                            onChange={(e) => setField("profession", e.target.value)}
                            onBlur={() => onBlur("profession")}
                            {...inputA11y(fid("profession"), errors.profession, true)}
                            className={`${inputCls(!!errors.profession)} select-native`}
                          >
                            <option value="">Select profession</option>
                            {PROFESSIONS.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>

                      <div className="rounded-[var(--radius-md)] bg-surface-alt p-4 text-sm leading-relaxed text-ink-muted">
                        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-ink">
                          <input
                            id={fid("consent")}
                            type="checkbox"
                            name="consent"
                            checked={values.consent}
                            aria-required="true"
                            aria-invalid={errors.consent ? true : undefined}
                            aria-describedby={errors.consent ? `${fid("consent")}-error` : undefined}
                            onChange={(e) => {
                              markStarted();
                              const next = { ...values, consent: e.target.checked };
                              setValues(next);
                              if (errors.consent || showSummary) refresh(next, ["consent"]);
                            }}
                            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[var(--color-accent)]"
                          />
                          <span>
                            I agree that FitHappns may use these details to confirm my 1:1 session and send the Meet
                            link and reminders on WhatsApp.
                            <span className="text-accent" aria-hidden="true">
                              {" "}
                              *
                            </span>
                          </span>
                        </label>
                        {errors.consent ? (
                          <p id={`${fid("consent")}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
                            <Alert className="mt-0.5 size-4 shrink-0" />
                            {errors.consent}
                          </p>
                        ) : null}
                      </div>
                    </fieldset>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.98 }}
                      className="mt-6 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-accent px-6 font-display text-lg font-bold uppercase tracking-[0.06em] text-ink-inverse transition-colors hover:bg-accent-strong"
                    >
                      Next: pick a time <ArrowRight className="size-5" />
                    </motion.button>
                  </motion.form>
                ) : step === "slot" ? (
                  <motion.div
                    key="slot"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    <h3 ref={stepHeadingRef} tabIndex={-1} className="font-display text-xl font-bold tracking-[-0.01em] text-ink outline-none">
                      Pick a date and time
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">All times are India Standard Time (IST).</p>

                    <div role="radiogroup" aria-label="Date" className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-7 sm:px-7">
                      {days.map((d) => {
                        const on = d.key === dayKey;
                        return (
                          <button
                            key={d.key}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            aria-label={d.long}
                            onClick={() => {
                              setDayKey(d.key);
                              setSlot("");
                            }}
                            className={`flex min-w-[4.25rem] shrink-0 cursor-pointer flex-col items-center rounded-[var(--radius-md)] border px-2 py-2.5 transition-colors ${
                              on ? "border-accent bg-accent text-ink-inverse" : "border-line-strong bg-surface text-ink hover:border-ink-subtle"
                            }`}
                          >
                            <span className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${on ? "text-ink-inverse/85" : "text-ink-subtle"}`}>{d.weekday}</span>
                            <span className="font-display text-2xl font-bold leading-tight">{d.day}</span>
                            <span className={`text-xs ${on ? "text-ink-inverse/85" : "text-ink-muted"}`}>{d.month}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div role="radiogroup" aria-label={day ? `Time on ${day.long}` : "Time"} className="mt-5 grid grid-cols-3 gap-2">
                      {day?.slots.map((s) => {
                        const on = s.iso === slot;
                        return (
                          <button
                            key={s.iso}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => {
                              setSlot(s.iso);
                              setSlotError("");
                            }}
                            className={`min-h-12 cursor-pointer rounded-[var(--radius-sm)] border text-[0.95rem] font-semibold tabular-nums transition-colors ${
                              on ? "border-ink bg-ink text-ink-inverse" : "border-line-strong bg-surface text-ink hover:border-accent hover:text-accent"
                            }`}
                          >
                            {s.time}
                          </button>
                        );
                      })}
                    </div>
                    {slotError ? (
                      <p role="alert" className="mt-2 flex items-start gap-1.5 text-sm font-medium text-danger">
                        <Alert className="mt-0.5 size-4 shrink-0" />
                        {slotError}
                      </p>
                    ) : null}

                    <div className="mt-5 flex items-center gap-3 rounded-[var(--radius-md)] bg-surface-accent-tint p-4" aria-live="polite">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink-inverse">
                        <Calendar className="size-5" />
                      </span>
                      <p className="text-[0.95rem] leading-snug text-ink">
                        {slot ? (
                          <>
                            <strong className="font-semibold">{slotLabel(slot)}</strong>
                            <span className="block text-ink-muted">Private 1:1 live session with {coach.name} · Free</span>
                          </>
                        ) : (
                          <span className="text-ink-muted">Choose a time to see your session details.</span>
                        )}
                      </p>
                    </div>

                    {status === "error" ? (
                      <p role="alert" className="mt-4 flex gap-2 text-[0.95rem] text-danger">
                        <Alert className="mt-0.5 size-5 shrink-0" /> Your session isn&rsquo;t booked yet. Please try again.
                      </p>
                    ) : null}

                    <motion.button
                      type="button"
                      onClick={onConfirm}
                      disabled={status === "submitting"}
                      whileTap={status === "submitting" ? undefined : { scale: 0.98 }}
                      className="mt-6 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-accent px-6 font-display text-lg font-bold uppercase tracking-[0.06em] text-ink-inverse transition-colors hover:bg-accent-strong disabled:cursor-wait disabled:opacity-80"
                    >
                      {status === "submitting" ? (
                        <>
                          <Spinner className="size-5" /> Booking…
                        </>
                      ) : (
                        <>
                          Confirm My Session <ArrowRight className="size-5" />
                        </>
                      )}
                    </motion.button>
                    <p className="sr-only" aria-live="polite">
                      {status === "submitting" ? "Booking your session" : ""}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep("details")}
                      disabled={status === "submitting"}
                      className="mt-3 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 font-semibold text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                    >
                      <ArrowRight className="size-4 rotate-180" /> Back to your details
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="done"
                    role="status"
                    aria-live="polite"
                    className="py-6 text-center"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  >
                    <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-ink-inverse">
                      <Check className="size-7" />
                    </span>
                    <h3 ref={doneRef} tabIndex={-1} className="display mt-5 text-4xl text-ink outline-none">
                      You&rsquo;re booked
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-ink-muted">
                      {slotLabel(slot)}. We&rsquo;ll send your confirmation and Meet link on WhatsApp.
                    </p>
                    <button
                      type="button"
                      onClick={goToBooked}
                      className="mt-6 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] bg-ink px-6 font-display font-bold uppercase tracking-[0.06em] text-ink-inverse hover:bg-surface-dark-raised"
                    >
                      Continue <ArrowRight className="size-5" />
                    </button>
                    <p className="mt-3 text-sm text-ink-subtle">Taking you there automatically…</p>
                    <p className="mt-2 text-xs text-ink-subtle">Preview only: no details were sent or stored.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
