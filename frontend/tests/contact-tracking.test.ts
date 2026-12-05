import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildContactClickPayload, campaignAttribution, initializeContactAttribution } from "@/lib/contact-tracking";
import { privacyCopy } from "@/data/privacy-fallback";
import { cookiePolicyFallback } from "@/data/cookie-policy-fallback";
import type { ContactAttribution } from "@/lib/types";

const context = {
  href: "tel:1800121410410",
  text: "Call JR Compliance",
  pageUrl: "https://www.jrcompliance.com/?utm_source=google&utm_medium=cpc&utm_campaign=jr-compliance",
  pageTitle: "JR Compliance | Global Compliance Consultants",
  attribution: { utm_source: "google", utm_medium: "cpc", utm_campaign: "jr-compliance" },
};

describe("contact-click payload contract", () => {
  it("builds the exact call payload without changing the link's phone number", () => {
    assert.deepEqual(buildContactClickPayload({ channel: "call", buttonLocation: "navbar" }, context), {
      event_info: "call_click",
      page_name: "Home",
      text: "Call JR Compliance",
      metadata: {
        button_location: "navbar", page_url: context.pageUrl, pathname: "/",
        phone_number: "1800121410410", ...context.attribution,
      },
    });
  });

  it("uses the current page and mobile placement, and omits empty or extra metadata", () => {
    const pageUrl = "https://jrcompliance.com/corporate/sole-proprietorship-registration?ref=nav#overview";
    assert.deepEqual(buildContactClickPayload({ channel: "call", buttonLocation: "navbar_mobile" }, {
      ...context, pageUrl, pageTitle: "Sole Proprietorship | JR Compliance", href: "tel:%2B919266450125", text: "  ",
      attribution: { utm_source: " google ", utm_medium: "", utm_campaign: " ", extra: "never-send" } as ContactAttribution,
    }), {
      event_info: "call_click", page_name: "Sole Proprietorship | JR Compliance", text: "+919266450125",
      metadata: { button_location: "navbar_mobile", page_url: pageUrl, pathname: "/corporate/sole-proprietorship-registration", phone_number: "+919266450125", utm_source: "google" },
    });
  });

  it("extracts both configured WhatsApp URL formats and the accessible label", () => {
    for (const href of ["https://wa.me/919266450125?text=Hello", "https://api.whatsapp.com/send?phone=%2B919266450125&text=Hello"]) {
      assert.deepEqual(buildContactClickPayload({ channel: "whatsapp", buttonLocation: "floating_widget" }, {
        ...context, href, text: "Chat on WhatsApp", attribution: undefined,
      }), {
        event_info: "whatsapp_click", page_name: "Home", text: "Chat on WhatsApp",
        metadata: { button_location: "floating_widget", page_url: context.pageUrl, pathname: "/", whatsapp_number: "919266450125" },
      });
    }
  });

  it("uses the configured message and pathname when labels or page titles are absent", () => {
    const payload = buildContactClickPayload({ channel: "whatsapp", buttonLocation: "floating_widget" }, {
      ...context, href: "https://api.whatsapp.com/send?phone=919266450125&text=Help+with+BIS", text: " ",
      pageUrl: "https://jrcompliance.com/approval/isi-certificate", pageTitle: " ",
    });
    assert.equal(payload?.text, "Help with BIS");
    assert.equal(payload?.page_name, "/approval/isi-certificate");
  });

  it("ignores malformed or unrelated contact links", () => {
    for (const href of ["", "mailto:support@jrcompliance.com", "tel:", "tel:%ZZ"]) {
      assert.equal(buildContactClickPayload({ channel: "call", buttonLocation: "navbar" }, { ...context, href }), null);
    }
    for (const href of ["invalid", "http://wa.me/919266450125", "https://wa.me.evil.test/919266450125", "https://wa.me/", "https://wa.me/--", "https://api.whatsapp.com/send?phone=hello", "https://api.whatsapp.com/other?phone=919266450125"]) {
      assert.equal(buildContactClickPayload({ channel: "whatsapp", buttonLocation: "floating_widget" }, { ...context, href }), null);
    }
  });

  it("keeps only the three nonempty campaign fields and can be imported on the server", () => {
    assert.deepEqual(campaignAttribution("?utm_source=google&utm_medium=%20&utm_campaign=jr%20compliance&gclid=private&email=private"), {
      utm_source: "google", utm_campaign: "jr compliance",
    });
    assert.deepEqual(campaignAttribution(""), {});
    assert.deepEqual(initializeContactAttribution(), {});
  });

  it("describes tracking as necessary without exposing the collector in visitor copy", () => {
    assert.equal(privacyCopy.necessaryDescription, "Navigation, inquiry forms, contact-link click tracking and saving your choices.");
    const policy = JSON.stringify(cookiePolicyFallback);
    assert.match(policy, /jr-contact-attribution/);
    assert.match(policy, /Necessary contact-link measurement/);
    assert.doesNotMatch(JSON.stringify(privacyCopy) + policy, /testhook/i);
  });
});
