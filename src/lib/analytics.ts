/**
 * Analytics boundary. Event shapes match the live site's GTM dataLayer events.
 * NEVER pass form values here: no names, contact details, age, profession or
 * fitness goal. Health-related answers must not reach analytics.
 */
type DataLayerEvent = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

function push(event: DataLayerEvent) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

/** Same shape as the live site: { event: "gtm_cta_click", cta_label, cta_location, page_path } */
export function trackCtaClick(label: string, location: string) {
  push({
    event: "gtm_cta_click",
    cta_label: label,
    cta_location: location,
    page_path: window.location.pathname,
  });
}

/** Fired only after the backend confirms success. Mirrors the live Mixpanel event name. */
export function trackLeadSubmitted() {
  push({ event: "form_submit", form_name: "lead_form" });
}

/**
 * Funnel events from the developer handover (section 08). Payloads carry only
 * page-structure identifiers — never form answers, goals or health data.
 */
export function trackOutcomeClick(outcomeId: string) {
  push({ event: "outcome_click", outcome_id: outcomeId, page_path: window.location.pathname });
}

export function trackProofView(caseId: string) {
  push({ event: "proof_view", case_id: caseId, page_path: window.location.pathname });
}

export function trackFormStart(formName = "one_to_one_booking") {
  push({ event: "form_start", form_name: formName });
}

/** Fired with form_submit, only after the backend confirms the registration. */
export function trackRegistrationConfirmed(formName = "one_to_one_booking") {
  push({ event: "registration_confirmed", form_name: formName });
}

/**
 * Traffic source (brief p.8). Sent once per page view: UTM tags and the
 * referring host only. Never personal data.
 */
export function trackTrafficSource() {
  if (typeof window === "undefined") return;
  const q = new URLSearchParams(window.location.search);
  let referrer = "";
  try {
    referrer = document.referrer ? new URL(document.referrer).hostname : "";
  } catch {
    /* ignore */
  }
  push({
    event: "traffic_source",
    utm_source: q.get("utm_source") ?? "",
    utm_medium: q.get("utm_medium") ?? "",
    utm_campaign: q.get("utm_campaign") ?? "",
    referrer_host: referrer,
    page_path: window.location.pathname,
  });
}
