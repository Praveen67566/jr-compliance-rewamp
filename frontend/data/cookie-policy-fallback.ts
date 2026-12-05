import type { LegalContentBlock, LegalInlineNode, LegalPageData } from "@/lib/types";

const paragraph = (...children: (string | LegalInlineNode)[]): LegalContentBlock => ({
  type: "paragraph",
  children: children.map((child) => typeof child === "string" ? { type: "text", text: child } : child),
});
const link = (text: string, url: string): LegalInlineNode => ({
  type: "link", url, children: [{ type: "text", text }],
});
const list = (...items: string[]): LegalContentBlock => ({
  type: "list", format: "unordered",
  children: items.map((text) => ({ type: "list-item", children: [{ type: "text", text }] })),
});

/** Original JR Compliance copy based on the active website's storage and controls. */
export const cookiePolicyFallback: LegalPageData = {
  slug: "cookie-policy",
  eyebrow: "Privacy & your choices",
  title: "Cookie Policy",
  introduction: [
    paragraph("This Cookie Policy explains how JR Compliance uses cookies, browser storage and similar technologies when you browse our corporate, approval and global compliance services, watch service videos or contact our team."),
    paragraph("You can review your choices using Privacy preferences on this page or in the website footer. This policy should be read with our ", link("Privacy Policy", "/privacy-policy"), ". Your browser choices are separate from permission to contact you about an enquiry."),
  ],
  sections: [
    {
      title: "What are cookies and similar technologies?",
      body: [
        paragraph("Cookies are small text files that a website or service can place in your browser. They can help a service recognise a browser, remember a choice or understand how its pages are used."),
        paragraph("We also use local storage, which keeps information in your browser until it is removed or replaced. Session storage usually lasts for the current browser tab. Embedded videos, advertising tags and pixels can also send information to their providers without setting a cookie. This policy covers these technologies as well as cookies."),
      ],
    },
    {
      title: "Why we use these technologies",
      body: [
        list(
          "Necessary functions: support navigation and inquiry forms, remember your privacy and accessibility choices, and record contact-link clicks.",
          "Optional preferences: remember additional personalisation choices when a supported feature is available and you allow it.",
          "Analytics: understand visits and interactions with service pages, and assess website performance.",
          "External media and marketing: display embedded YouTube videos and support permitted advertising and campaign measurement.",
        ),
        paragraph("Browsing service information and submitting an enquiry do not require you to accept optional categories. Details of the existing advertising-page behaviour are set out separately below."),
      ],
    },
    {
      title: "Necessary storage on this website",
      body: [
        list(
          "jr-consent — first-party local storage that remembers your optional category choices, when they were saved, the consent version and a broad region used by the privacy controls. It does not contain your name, email address or telephone number.",
          "jr-accessibility-v1 — first-party local storage that remembers accessibility settings you choose, such as text size, contrast, reduced motion and accessibility profiles. These settings are treated as necessary to provide the experience you request.",
          "jr-contact-attribution — first-party session storage that remembers only utm_source, utm_medium and utm_campaign from your initial landing URL for contact-link measurement. Empty campaign fields are omitted. This snapshot lasts for the current browser tab and is not replaced when you navigate or reload.",
        ),
        paragraph("The local-storage records do not have a browser-set cookie expiry. They remain until cleared or replaced. The contact-attribution session-storage record ends with the browser tab's session. A saved privacy choice is rechecked against the current consent settings; the site can ask you to choose again when the policy version or applicable regional settings change, or when a configured renewal period expires."),
        paragraph("If browser storage is blocked, privacy choices can apply for the current visit but may not be remembered after a reload. Clearing site data also removes saved accessibility settings."),
      ],
    },
    {
      title: "Necessary contact-link measurement",
      body: [
        paragraph("Clicking the shared header call icon or floating WhatsApp button sends a contact-click record containing the button label, current page name and URL, pathname, button placement, the JR Compliance contact number linked by the button, and any retained campaign fields. These records measure clicks, not connected calls or sent WhatsApp messages."),
        paragraph("Contact-link measurement and its tab-session attribution storage are Necessary features that remain on before you make an optional privacy choice and after rejection or withdrawal. Global Privacy Control continues to restrict optional marketing; it does not switch off this contact-link measurement. If browser storage is unavailable, campaign fields are retained in memory for the current page and client-side navigation only."),
      ],
    },
    {
      title: "Optional analytics, videos and marketing",
      body: [
        paragraph("On our ordinary website pages, optional integrations wait for the relevant permission. The combined Google Tag Manager and Meta measurement integration requires both Analytics and External media and marketing to be enabled. Selecting only one of those categories does not enable that combined integration."),
        paragraph("YouTube service videos use privacy-enhanced embeds and are loaded after you allow External media and marketing. A video is also blocked when the Seizure Safe accessibility profile is active. Once a player loads, YouTube may receive information such as your IP address, browser details and viewing activity, and may use its own storage."),
        paragraph("Available optional features can vary by page. Selecting Optional preferences permits supported personalisation features; it does not itself add a feature or set a separate personalisation cookie. Providers may use cookies or other identifiers for their own services once they run."),
      ],
    },
    {
      title: "Advertising landing pages and the thank-you page",
      body: [
        paragraph("Our BIS advertising landing page at /ads/bis-certification and the /thank-you confirmation page load Google Tag Manager when the page opens, before you make a privacy choice. Google consent signals initially default to denied and are updated when you save your choices."),
        paragraph("Tags configured in that container may make requests before optional consent or continue running after withdrawal, depending on their individual settings. This can include measurement, advertising, session-analysis or security services. A denied Google consent signal does not automatically block every third-party tag or guarantee that no cookies are set. The separate Meta integration remains subject to both analytics and marketing permission."),
        paragraph("Withdrawing consent updates the site's consent signals and the separate Meta permission. On these two pages, it does not remove every script already loaded by the container or undo information already sent. Browser controls provide an additional way to block or remove stored identifiers."),
      ],
    },
    {
      title: "Third-party services and cookie information",
      body: [
        paragraph("Our integrations include Google Tag Manager, Google measurement and advertising services, Meta and YouTube. Depending on the published campaign configuration, other providers may also be loaded through Google Tag Manager. The technologies and storage they use can change with that configuration, your browser and your choices."),
        paragraph("Google identifiers such as _ga and _gcl_* and Meta identifiers such as _fbp and _fbc are examples of provider-managed storage that the website recognises for cleanup. Their names are not a statement that every identifier is present on every visit. Browser restrictions and the way a service is embedded can prevent cookies from being set."),
        paragraph("Provider-controlled storage and retention periods vary. For their current explanations, see ", link("Google's cookie information", "https://policies.google.com/technologies/cookies"), ", ", link("Meta's Cookie Policy", "https://www.facebook.com/privacy/policies/cookies/"), " and ", link("Google's Privacy Policy, including YouTube", "https://policies.google.com/privacy"), ". We do not apply one fixed retention period to every third-party technology."),
        paragraph("Following a telephone, email, social-media or WhatsApp link opens the service you request. Its provider's own privacy and storage rules apply when you use that external service."),
      ],
    },
    {
      title: "Accepting, customising and declining optional features",
      body: [
        list(
          "Accept All enables the optional categories available through our controls, subject to browser privacy signals such as Global Privacy Control.",
          "Customize Preferences opens the existing privacy panel. You can choose Optional preferences, Analytics, and External media and marketing separately, then select Save preferences.",
          "To decline all optional categories on your first visit, choose Customize Preferences, leave the optional boxes off, and select Save preferences. Necessary features remain available.",
          "You can browse the website without selecting Accept All. Simply continuing to browse does not save an optional consent choice through these controls.",
        ),
        paragraph("Choices are saved for the current browser and device when storage is available. Other browsers, devices and private-browsing sessions may require a separate choice. The advertising-page behaviour described above still applies."),
      ],
    },
    {
      title: "Changing or withdrawing your choices",
      body: [
        paragraph("Open Privacy preferences on this page or in the footer at any time. Change individual categories and select Save preferences, or use Withdraw consent to turn all optional categories off. Reset optional preferences also turns those categories off while keeping the panel open."),
        paragraph("On ordinary website pages, withdrawing the relevant permission removes the optional tracking frame and embedded video players without reloading the page or clearing an unfinished enquiry form. The website also attempts to remove known, readable analytics and marketing identifiers for categories you have declined. It cannot erase information already sent or cookies that belong to another provider's domain or are inaccessible to page scripts."),
        paragraph("When Global Privacy Control is detected, our privacy controls keep External media and marketing off, including when you select Accept All. The preferences panel explains this restriction. Where offered, Opt out of sale or sharing also turns that category off while retaining your other saved choices."),
      ],
    },
    {
      title: "Managing cookies in your browser",
      body: [
        paragraph("Your browser settings can let you inspect or delete cookies and site storage, block third-party cookies or clear data when you close the browser. The available controls depend on your browser and device. See its help settings for instructions."),
        paragraph("Blocking or deleting storage may mean that the website cannot remember your privacy or accessibility choices, and some optional features may not work. Deleting stored identifiers does not delete information previously received by a provider or automatically withdraw permission saved on a different device."),
      ],
    },
    {
      title: "Changes to this policy",
      body: [
        paragraph("We may update this policy when website features, providers or privacy controls change. The version published on this page describes the current website configuration. A change that requires a fresh choice can cause the privacy controls to ask you again."),
      ],
    },
    {
      title: "Contact JR Compliance",
      body: [
        paragraph("For questions about cookies or your website privacy choices, email ", link("support@jrcompliance.com", "mailto:support@jrcompliance.com"), " or use our ", link("Contact Us page", "/contact-us"), ". For information about enquiries and other personal information, please read our ", link("Privacy Policy", "/privacy-policy"), "."),
      ],
    },
  ],
  seo: {
    title: "Cookie Policy | JR Compliance",
    description: "Learn how JR Compliance uses cookies and browser storage, what optional features do, and how to manage or withdraw your privacy choices.",
    robots: "index,follow",
    noIndex: false,
  },
};
