"use client";

import { useEffect, useState } from "react";
import { BOOKED_ORIGIN_KEY, BOOKED_SLOT_KEY, slotLabel } from "@/lib/booking";

/** Reads the chosen slot (not personal data) from this tab's session, then links back to the page booked from. */
export function BookedDetails({ sessionName }: { sessionName: string }) {
  const [slot, setSlot] = useState("");
  const [backHref, setBackHref] = useState("/ggl-demo");

  useEffect(() => {
    try {
      const s = sessionStorage.getItem(BOOKED_SLOT_KEY);
      const from = sessionStorage.getItem(BOOKED_ORIGIN_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after hydration
      if (s && !Number.isNaN(Date.parse(s))) setSlot(slotLabel(s));
      if (from && from.startsWith("/")) setBackHref(from);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <>
      <dl className="mt-8 grid max-w-2xl gap-x-8 gap-y-4 border-y border-line-dark py-5 sm:grid-cols-2">
        {[
          ["Session", sessionName],
          ["Date & time", slot || "As chosen when booking"],
          ["Format", "Private 1:1, live on Google Meet"],
          ["Fee", "Free"],
        ].map(([t, v]) => (
          <div key={t}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-inverse-muted">{t}</dt>
            <dd className="mt-1 text-lg font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <p className="max-w-xl rounded-[var(--radius-md)] bg-white/5 p-4 text-sm text-ink-inverse-muted ring-1 ring-white/10">
          Preview only: this page shows the confirmation design. No booking was sent or stored.
        </p>
        <a href={backHref} className="inline-flex min-h-12 items-center px-1 font-semibold underline underline-offset-4">
          Back to the 1:1 session page
        </a>
      </div>
    </>
  );
}
