"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { usePrivacy } from "./privacy-provider";
import { clearOptionalStorage, trackingFrameDocument, trackingEvent } from "@/lib/privacy-tracking";
import { usesDirectTagManager } from "@/lib/campaign-tracking";

type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  __jrCampaignMetaAllowed?: boolean;
  __jrCampaignMetaInitialized?: boolean;
};

/** Ordinary routes keep the existing isolated, consent-gated container.
 * The two campaign routes supply their own server-rendered direct bootstrap. */
export function GoogleTagManager() {
  const { allowed, register, ready } = usePrivacy();
  const pathname = usePathname();
  const documentPath = useRef(pathname);
  const direct = usesDirectTagManager(pathname);
  // Main-page vendor code cannot be unloaded. Cross this boundary with a fresh
  // document so it never survives onto a route using the isolated loader.
  // Also re-run page-load triggers when the campaign form reaches /thank-you.
  const reload = documentPath.current !== pathname && (direct || usesDirectTagManager(documentPath.current));
  const permitted = !direct && !reload && allowed("analytics") && allowed("marketing");
  const frame = useRef<HTMLIFrameElement | null>(null);
  const permission = useRef(allowed);
  permission.current = allowed;

  useEffect(() => {
    if (reload) window.location.reload();
  }, [reload]);

  useEffect(() => {
    if (!direct || reload) return;
    const tagWindow = window as TagWindow;
    const analytics = allowed("analytics");
    const marketing = allowed("marketing");
    tagWindow.gtag?.("consent", "update", {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: marketing ? "granted" : "denied",
      ad_user_data: marketing ? "granted" : "denied",
      ad_personalization: marketing ? "granted" : "denied",
    });
    // Keep the existing Meta permission rule. The bootstrap deduplicates init
    // and PageView against the published container and discards denied events.
    tagWindow.__jrCampaignMetaAllowed = analytics && marketing;
    if (analytics && marketing) {
      tagWindow.fbq?.("consent", "grant");
      if (!tagWindow.__jrCampaignMetaInitialized) {
        tagWindow.__jrCampaignMetaInitialized = true;
        tagWindow.fbq?.("init", "1027798165813441");
        tagWindow.fbq?.("track", "PageView");
        if (!document.querySelector('script[src="https://connect.facebook.net/en_US/fbevents.js"]')) {
          const script = document.createElement("script");
          script.id = "campaign-meta-pixel-base";
          script.async = true;
          script.src = "https://connect.facebook.net/en_US/fbevents.js";
          document.head.append(script);
        }
      }
    } else tagWindow.fbq?.("consent", "revoke");
  }, [allowed, direct, reload]);

  useEffect(() => {
    const analytics = register({ id: "google-tag-manager", category: "analytics" });
    const marketing = register({ id: "google-tag-manager", category: "marketing" });
    return () => { analytics(); marketing(); };
  }, [register]);

  useEffect(() => {
    if (ready) clearOptionalStorage(allowed("analytics"), allowed("marketing"));
  }, [ready, allowed]);

  useEffect(() => {
    if (!permitted) return;
    const element = document.createElement("iframe");
    element.id = "google-tag-manager";
    element.title = "Optional measurement";
    element.hidden = true;
    element.setAttribute("aria-hidden", "true");
    element.setAttribute("sandbox", "allow-scripts");
    element.referrerPolicy = "no-referrer";
    element.srcdoc = trackingFrameDocument(location.origin, location.pathname);
    frame.current = element;
    const tagWindow = window as TagWindow;
    const dataLayer = tagWindow.dataLayer ?? [];
    tagWindow.dataLayer = dataLayer;
    const previousPush = dataLayer.push;
    let loaded = false;
    let startupTimer: number | undefined;
    const pending: Record<string, string>[] = [];
    const send = (value: unknown) => {
      if (!permission.current("analytics") || !permission.current("marketing")) return;
      const event = trackingEvent(value);
      if (!event) return;
      if (loaded) element.contentWindow?.postMessage({ type: "jr-tracking-event", event }, "*");
      else if (pending.length < 20) pending.push(event);
    };
    dataLayer.push = (...items) => {
      items.forEach(send);
      return previousPush.apply(dataLayer, items);
    };
    const onLoad = () => {
      if (loaded) return;
      if (!permission.current("analytics") || !permission.current("marketing")) return;
      loaded = true;
      element.contentWindow?.postMessage({ type: "jr-tracking-start" }, "*");
      pending.splice(0).forEach(send);
    };
    // Keep vendor bootstrap outside the frame's document-load work.
    const onDocumentLoad = () => { startupTimer = window.setTimeout(onLoad, 100); };
    element.addEventListener("load", onDocumentLoad);
    document.body.append(element);
    return () => {
      // Destroy the execution context, including arbitrary container timers and SDKs.
      loaded = false; pending.length = 0;
      window.clearTimeout(startupTimer);
      element.remove(); frame.current = null;
      element.removeEventListener("load", onDocumentLoad);
      dataLayer.push = previousPush;
    };
  }, [permitted]);

  useEffect(() => {
    if (!permitted) return;
    const event = { event: "page_view", page_path: pathname };
    frame.current?.contentWindow?.postMessage({ type: "jr-tracking-event", event }, "*");
  }, [pathname, permitted]);

  return null;
}
