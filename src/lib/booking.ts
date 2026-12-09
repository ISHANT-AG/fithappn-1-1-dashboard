/**
 * 1:1 session booking — FRONT-END ONLY (no backend connected).
 *
 * Mirrors the live fithappns.com/ggl-demo/book flow: step 1 collects details
 * (name, email, WhatsApp number, age range, profession), step 2 picks a date
 * and time, then a WhatsApp confirmation with the Meet link is promised.
 *
 * Nothing is sent or stored. `sampleSlots` stands in for real availability:
 * when the booking backend is connected, load the coach's open slots from it
 * and replace `submitBooking` with the real request.
 */
export const BOOKED_PATH = "/ggl-demo/booked";
export const BOOKED_ORIGIN_KEY = "fithappns:booked-from";
export const BOOKED_SLOT_KEY = "fithappns:booked-slot";

/** Options copied from the live booking form. */
export const AGE_RANGES = ["18-23", "23-29", "30-36", "36-45", "45+"] as const;
export const PROFESSIONS = [
  "IT & Tech",
  "Marketing",
  "Data Scientist",
  "Finance & Legal",
  "Designers/Writers/Content Creators",
  "Entrepreneurs / Business Owners",
  "Sales",
  "Operations",
  "HR",
  "Coaches/ Teachers",
  "Student",
  "Others",
] as const;

export type DetailsValues = {
  name: string;
  email: string;
  phone: string;
  age: string;
  profession: string;
  consent: boolean;
};
export type DetailsField = keyof DetailsValues;
export type DetailsErrors = Partial<Record<DetailsField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateDetails(v: DetailsValues): DetailsErrors {
  const e: DetailsErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length !== 10 || !/^[6-9]/.test(digits))
    e.phone = "Enter your 10-digit WhatsApp number, e.g. 98765 43210.";
  if (!v.age) e.age = "Choose your age range.";
  if (!v.profession) e.profession = "Choose your profession.";
  if (!v.consent) e.consent = "Please agree so we can confirm your session on WhatsApp.";
  return e;
}

export type Slot = { iso: string; time: string };
export type SlotDay = { key: string; weekday: string; day: string; month: string; long: string; slots: Slot[] };

const TZ = "Asia/Kolkata";
/** Sample hours (IST) for the preview. Replace with the coach's real availability. */
const SAMPLE_HOURS = ["10:00", "11:30", "13:00", "17:00", "18:30", "20:00"];

/** The next `days` days in IST, starting tomorrow, each with the sample times. */
export function sampleSlots(now = new Date(), days = 7): SlotDay[] {
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: TZ, ...o });
  const ymd = fmt({ year: "numeric", month: "2-digit", day: "2-digit" });
  const out: SlotDay[] = [];
  for (let i = 1; i <= days; i++) {
    const d = new Date(now.getTime() + i * 86_400_000);
    const parts = Object.fromEntries(ymd.formatToParts(d).map((p) => [p.type, p.value]));
    const key = `${parts.year}-${parts.month}-${parts.day}`;
    const slots = SAMPLE_HOURS.map((h) => {
      const at = new Date(`${key}T${h}:00+05:30`);
      return { iso: at.toISOString(), time: fmt({ hour: "numeric", minute: "2-digit", hour12: true }).format(at).toUpperCase() };
    });
    out.push({
      key,
      weekday: fmt({ weekday: "short" }).format(d),
      day: fmt({ day: "numeric" }).format(d),
      month: fmt({ month: "short" }).format(d),
      long: fmt({ weekday: "long", day: "numeric", month: "long" }).format(d),
      slots,
    });
  }
  return out;
}

/** e.g. "Thursday, 10 December · 6:30 PM IST" */
export function slotLabel(iso: string) {
  const d = new Date(iso);
  const day = new Intl.DateTimeFormat("en-IN", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" }).format(d);
  const time = new Intl.DateTimeFormat("en-IN", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true })
    .format(d)
    .toUpperCase();
  return `${day} · ${time} IST`;
}

export type BookingResult = { ok: true } | { ok: false; message: string };

/** Simulated submission for the front-end preview. No network request is made. */
export async function submitBooking(details: DetailsValues, slotIso: string): Promise<BookingResult> {
  void details;
  void slotIso;
  await new Promise((r) => setTimeout(r, 900));
  return { ok: true };
}
