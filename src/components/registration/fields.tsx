import type { ReactNode } from "react";
import { Alert } from "@/components/icons";

/** Shared form field styling and accessibility wiring for the registration and booking dialogs. */
export function inputCls(invalid: boolean) {
  return `block w-full min-h-12 rounded-[var(--radius-sm)] border bg-surface px-3.5 text-base text-ink transition-colors placeholder:text-ink-subtle focus:outline-none focus-visible:outline-none focus:border-ink focus:ring-2 focus:ring-ink/15 disabled:bg-surface-sunk ${
    invalid ? "border-danger" : "border-line-strong hover:border-ink-subtle"
  }`;
}

export function inputA11y(id: string, error: string | undefined, required: boolean, hasHint = false) {
  const describedBy = [hasHint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return {
    "aria-invalid": error ? (true as const) : undefined,
    "aria-required": required || undefined,
    "aria-describedby": describedBy || undefined,
  };
}

export function Field({
  id,
  label,
  required,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-accent" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
        {optional ? <span className="font-normal text-ink-muted"> (optional)</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
          <Alert className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
