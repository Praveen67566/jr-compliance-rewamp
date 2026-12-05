import type { ContactAttribution, ContactClickPayload, ContactClickTarget } from "@/lib/types";

export const CONTACT_ATTRIBUTION_KEY = "jr-contact-attribution";
const attributionKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;
let landingAttribution: ContactAttribution | undefined;

/** Keep only the three campaign fields accepted by the call endpoint. */
function attributionFields(value: unknown): ContactAttribution {
  const result: ContactAttribution = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return result;
  for (const key of attributionKeys) {
    const field = (value as Record<string, unknown>)[key];
    if (typeof field === "string" && field.trim()) result[key] = field.trim();
  }
  return result;
}

export function campaignAttribution(search: string): ContactAttribution {
  const parameters = new URLSearchParams(search);
  return attributionFields(Object.fromEntries(attributionKeys.map((key) => [key, parameters.get(key)])));
}

/** First landing per tab, including an empty snapshot; never replace it on navigation. */
export function initializeContactAttribution(): ContactAttribution {
  if (typeof window === "undefined") return {};
  if (landingAttribution !== undefined) return landingAttribution;
  try {
    const stored = window.sessionStorage.getItem(CONTACT_ATTRIBUTION_KEY);
    const parsed: unknown = stored === null ? null : JSON.parse(stored);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      landingAttribution = attributionFields(parsed);
      return landingAttribution;
    }
  } catch { /* Keep working when storage is unavailable or invalid. */ }
  landingAttribution = campaignAttribution(window.location.search);
  try {
    window.sessionStorage.setItem(CONTACT_ATTRIBUTION_KEY, JSON.stringify(landingAttribution));
  } catch { /* The in-memory snapshot still survives client navigation. */ }
  return landingAttribution;
}

type ContactClickContext = {
  href: string;
  text: string;
  pageUrl: string;
  pageTitle: string;
  attribution?: ContactAttribution;
};

export function buildContactClickPayload(target: ContactClickTarget, context: ContactClickContext): ContactClickPayload | null {
  try {
    const page = new URL(context.pageUrl);
    const common = {
      page_name: page.pathname === "/" ? "Home" : context.pageTitle.trim() || page.pathname,
      text: context.text.trim(),
    };
    const metadata = {
      page_url: page.href,
      pathname: page.pathname,
      ...attributionFields(context.attribution),
    };
    if (target.channel === "call") {
      if (!/^tel:/i.test(context.href)) return null;
      const phone = decodeURIComponent(context.href.slice(4)).trim();
      if (!phone) return null;
      return {
        ...common,
        text: common.text || phone,
        event_info: "call_click",
        metadata: { ...metadata, button_location: target.buttonLocation, phone_number: phone },
      };
    }
    const link = new URL(context.href);
    if (link.protocol !== "https:") return null;
    const number = link.hostname === "wa.me" ? link.pathname.slice(1).replace(/\/$/, "")
      : link.hostname === "api.whatsapp.com" && link.pathname.replace(/\/$/, "") === "/send"
        ? link.searchParams.get("phone") : null;
    if (!number || !/^\+?[\d\s()-]+$/.test(number) || !/\d/.test(number)) return null;
    return {
      ...common,
      text: common.text || link.searchParams.get("text")?.trim() || number,
      event_info: "whatsapp_click",
      metadata: { ...metadata, button_location: target.buttonLocation, whatsapp_number: number.replace(/\D/g, "") },
    };
  } catch { return null; }
}

/** Necessary contact measurement is independent of optional vendor consent. */
export function trackContactClick(target: ContactClickTarget, link: HTMLAnchorElement): void {
  try {
    const payload = buildContactClickPayload(target, {
      href: link.getAttribute("href") ?? "",
      text: link.getAttribute("aria-label")?.trim() || link.textContent || "",
      pageUrl: window.location.href,
      pageTitle: document.title,
      attribution: initializeContactAttribution(),
    });
    if (!payload) return;
    void fetch(`https://testhook.jrcompliance.com/${target.channel}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      keepalive: true,
      body: JSON.stringify(payload),
    }).then((response) => {
      if (!response.ok) console.warn("Contact tracking failed", response.status);
    }).catch(() => console.warn("Contact tracking request failed"));
  } catch { /* Tracking must never interrupt the contact link. */ }
}
