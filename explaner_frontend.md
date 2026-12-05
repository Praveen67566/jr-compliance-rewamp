# Frontend explainer

This file explains what each important file in `frontend/` does. The frontend is the active Next.js 16 App Router app for JR Compliance. The old `site/` folder is only a content/media reference; the real UI lives here.

## Big picture

The frontend renders the shared routes plus nineteen Company Registration
detail routes and the first detail route for each of MCA Services, Import
Export Service, Government License & Certification, IPR Services, FSSAI, and
SEBI Business Registration, Tax and Accounting, Labour Compliance, and Fund
Raising, plus the first Bureau of Indian Standards and Pollution Advisory
routes, and the three completed fixed legal routes:

- `/`
- `/about-us`
- `/careers`
- `/contact-us`
- `/privacy-policy`
- `/terms-and-conditions`
- `/purchase-and-billing`
- `/corporate/[slug]` for the nineteen approved Company Registration
  slugs, DSC, IEC Code, Ayush License, Trademark Registration,
  Portfolio Manager Registration, GST Registration, Shop &
  Establishment Registration, and MSME Registration
- `/approval/<slug>` for FSSAI, ISI
  Certification, EPR Certification, and later complete CMS-only records across
  all ten Approval families: FSSAI, Bureau of Indian Standards, Pollution Advisory,
  Telecommunication Engineering Centre, Wireless Planning and Coordination,
  Bureau of Energy Efficiency, CDSCO Registration, AERB Approval, LMPC
  Certification, and STQC
- `/global/[slug]` for complete published CMS-only Global country landings
- `/global/[slug]` for complete published CMS-only Global
  certificate pages

The three legal routes are fixed sitemap entries, so the current sitemap
contains thirty-seven active routes. The seven new Approval integrations add
no local pages, and the two empty Global collections also add no active or
local route. Additional Corporate, Approval, and Global URLs appear in the
sitemap only after complete records are published in Strapi.

Corporate and Approval category slugs are fixed frontend identifiers. Existing
prefixed service URLs remain legacy entry points and return permanent 308
redirects to a unique direct family canonical URL.

Content comes from Strapi when `STRAPI_URL` and `STRAPI_API_TOKEN` are configured.
Implemented routes fall back to typed local content in
`frontend/data/*-fallback.ts` when Strapi is unavailable or incomplete. The
three legal routes use a restricted semantic Blocks fallback mirrored in the
CMS migration JSON. The seven empty CMS-only Approval families have no fallback
or first page, so their routes exist only after an editor publishes a complete
Strapi record.
The Global route families are also strictly CMS-only: they have no local
fallback, seed content, sample record, or default page and therefore return 404
when Strapi is unavailable or a matching complete published record is absent.

The main flow is:

1. `app/*/page.tsx` asks `lib/content.ts` for page data.
2. `lib/content.ts` calls `lib/strapi.ts`.
3. `lib/strapi.ts` maps Strapi records into types from `lib/types.ts`.
4. If Strapi is missing or fails, local fallback data is used when available;
   CMS-only pages without a fallback return 404.
5. Page components render inside `components/site-page-shell.tsx`, which adds the shared header and footer.

FSSAI now belongs to Approval at `/approval/[slug]`, including Water Report and
future complete published records in the unchanged `fssai-service-page` collection.
Old direct Corporate and categorized FSSAI URLs redirect permanently after
validating the destination; Basic Registration remains the only local fallback.
Approval URLs send consultations as `technical`. The targeted CMS navigation
publication and release-environment checks remain pending; see the
[FSSAI implementation status](maintenance-guides/move-fssai-to-approval-bootstrap.md#implementation-status--4-november-2026).

## Root files

`frontend/package.json`
: Defines the frontend package, dependencies, and scripts. It includes Tailwind
  CSS v4, its PostCSS adapter, the Markdown renderer/sanitizer used for Strapi
  Rich Text, and `tsx` for the built-in Node test runner. Important scripts are
  `npm run dev`, `npm run test`, `npm run typecheck`, `npm run build`, and
  `npm run start`.

`frontend/package-lock.json`
: Locks exact installed npm dependency versions.

`frontend/next.config.ts`
: Next.js configuration, including production headers and app behavior.

`frontend/tsconfig.json`
: TypeScript configuration.

`frontend/next-env.d.ts`
: Next.js generated TypeScript declarations. Do not manually edit unless you know why.

`frontend/tsconfig.tsbuildinfo`
: TypeScript incremental build cache. Generated file.

`frontend/.env.example`
: Safe environment variable template. Shows names like `STRAPI_URL`, `STRAPI_API_TOKEN`, `SITE_URL`, `STRAPI_REVALIDATE_SECRET`, and the server-only `LEAD_WEBHOOK_BASE_URL`.

`frontend/.env.local`
: Local machine environment values. This can contain secrets and should not be committed.

`frontend/.gitignore`
: Ignore rules for local env files, builds, dependencies, and generated output.

`frontend/README.md`
: Frontend-specific setup notes, content architecture, and CMS revalidation notes.

`frontend/AGENTS.md`
: Auto-generated Next.js/Codex guidance. It warns that this installed Next version may have breaking behavior and points agents to local Next docs before code changes.

`frontend/CLAUDE.md`
: Local assistant guidance for another coding assistant, if used.

## App router

`frontend/app/layout.tsx`
: Root layout for the whole app. Loads global CSS and wraps every route.

`frontend/app/globals.css`
: The intentionally small global stylesheet. It imports Tailwind v4, defines the approved Compliance Network tokens, applies baseline/reset rules, and owns only shared primitives (`section`, `eyebrow`), anchor offsets, and reduced-motion behavior. Do not add page or component styling here.

`frontend/app/animations.css`
: Shared keyframes for the existing CSS-only ambient motion. The reduced-motion override remains in `globals.css` so it applies everywhere.

`frontend/app/responsive.css`
: Existing responsive parity rules that span several components. Keep a new responsive rule with its component whenever it does not need to participate in this shared cascade.

`frontend/postcss.config.mjs`
: Enables Tailwind v4 through the official PostCSS adapter.

`frontend/app/page.tsx`
: Home page route. Loads home content and renders the home page component.

`frontend/app/about-us/page.tsx`
: About Us route. Loads About content, metadata, and renders the About page.

`frontend/app/careers/page.tsx`
: Careers route. Loads Careers content, metadata, and renders the Careers page.

`frontend/app/contact-us/page.tsx`
: Contact Us route. Loads Contact content, metadata, and renders the Contact page.

`frontend/app/privacy-policy/page.tsx`
: Static Privacy Policy route. Loads the fixed legal record, generates metadata
  through `pageMetadata`, renders the shared legal template, and revalidates
  every 60 seconds.

`frontend/app/terms-and-conditions/page.tsx`
: Static Terms and Conditions route. Uses the same typed legal loader,
  metadata helper, legal renderer, and 60-second route revalidation.

`frontend/app/purchase-and-billing/page.tsx`
: Static Purchase and Billing route. Uses the same fixed collection contract
  and shared renderer without adding a root-level dynamic catch-all.

`frontend/app/corporate/[slug]/page.tsx`
: Direct Corporate service route. It resolves the unique slug across Corporate
  collections, renders the shared service template, and emits canonical
  metadata/static params at `/corporate/<slug>`.

`frontend/app/approval/[slug]/page.tsx`
: Renders direct `/approval/<slug>` pages. Older categorized/nested URLs
  use the separate `[...legacy]` child route for query-preserving 308 redirects.

`frontend/app/global/[slug]/page.tsx`
: Shared CMS-only route for country and certificate pages at `/global/<slug>`.
  The slug must be unique across country landings and certificates, including
  certificates from different countries. Old country/certificate paths redirect.

`frontend/app/[category]/page.tsx`,
`frontend/app/[category]/[slug]/page.tsx`,
`frontend/app/corporate/[slug]/[service]/page.tsx`, and
`frontend/app/globals/[country]/page.tsx` /
`frontend/app/globals/[country]/[slug]/page.tsx`
: Compatibility redirects for former category/country URLs. They validate the
  original collection/country relationship, preserve queries, and return 404
  for missing, incomplete or ambiguous destinations.

`frontend/app/icon.tsx`
: Generates the app icon/fav icon through Next.

`frontend/app/robots.ts`
: Generates `robots.txt`.

`frontend/app/sitemap.ts`
: Generates `sitemap.xml` for the thirty-seven fixed active routes, including
  all three `legalPageSlugs`. Corporate and Approval services emit only their
  categorized canonical URLs. Complete published Global country and certificate
  paths are discovered from Strapi; empty Global collections add no URL.

`frontend/app/api/revalidate/route.ts`
: Secure Strapi webhook endpoint. It verifies an HMAC signature from Strapi and revalidates the matching Next cache tags after publish/unpublish/delete events,
  including `jr-legal-pages`, `jr-global-country-pages`, and
  `jr-global-certificate-pages`. Only allow-listed tags are accepted, and
  webhook invalidation complements the normal 60-second fetch revalidation.

`frontend/app/api/leads/route.ts`
: Same-origin consultation endpoint. It validates and normalizes the required
  fields, checks consent/honeypot/origin, applies the single-instance rate
  limit, derives the legacy lead type from the page path, and makes one
  server-side downstream request with an exact allow-listed payload.

`frontend/app/thank-you/page.tsx`
: Branded, noindex confirmation route used only after the downstream webhook
  returns a successful 2xx response. It is intentionally absent from sitemap.

## Shared components

`frontend/components/contact-tracking.tsx` and `frontend/lib/contact-tracking.ts`
: A root client initializer retains the first landing URL's three supported UTM
  fields in `jr-contact-attribution` session storage, with an in-memory fallback.
  The standard shared header call icon and dismissible floating WhatsApp link
  send one background JSON contact-click event per activation without delaying
  the link. Call placement follows the shared 980px mobile breakpoint; footer,
  body and custom campaign-header links are excluded. This is an always-on
  Necessary feature, separate from existing optional Google/Meta consent.
  Visitor-facing privacy copy uses generic contact-link measurement wording.

`frontend/components/site-page-shell.tsx`
: Shared page wrapper. Adds the page's optional, safely serialized CMS JSON-LD,
  `SiteHeader`, page content, and `SiteFooter`.

`frontend/components/site-header.tsx`
: Shared navbar/header. It renders the JR logo, desktop navigation, a two-pane category/link mega menu, contact CTA, and mobile navigation. Layout and responsive styling use Tailwind utilities; it consumes CMS/fallback navigation data.
  When Site Setting enables header-logo animation and supplies a festival image,
  the frontend automatically fits both images into the same responsive logo frame
  regardless of original dimensions, preserving their proportions without cropping.
  The logo and image crossfade in that fixed space on an eight-second loop
  after the image loads. Missing or failed images keep the normal logo visible.
  Hover/focus pauses switching, and reduced motion keeps only the normal logo.
  Global country links remain editor-managed through the existing
  `site-setting.headerMenu` Global category. Publishing a Global page does not
  add it to the navbar automatically.
  Each category also accepts an optional CMS logo at the far right of its
  selected desktop panel title row and beside its mobile summary label. The logos
  render without boxes, at 64px high on desktop and 48px on mobile with proportional,
  bounded widths. Without a logo, the desktop title keeps its blue dot and mobile
  labels reserve no logo space. The header uses the loaded Inter font with medium
  links and semibold navigation/headings.

`frontend/components/site-header.css`
: Header-only bluefield, navigation rail, popover, and mobile-menu artwork. It is imported once by the root layout to preserve the established cascade.

`frontend/components/site-footer.tsx`
: Shared footer. Renders logo, contact details, social links, link groups,
  popular services, legal links, and disclaimers from CMS/fallback data. Its
  three legal links now resolve to the completed local legal routes.
  Brand/contact details and service links use open responsive columns directly
  on the network background, followed by legal notices and the badge/copyright/
  policy row. Subtle horizontal dividers separate the areas without cards.

`frontend/components/site-footer.css`
: Footer-only network artwork, link treatments, and legal typography. Layout
  and responsive columns use Tailwind utilities in the shared footer component.

`frontend/components/sticky-cta-bar.tsx`
: Shared client boundary for the optional homepage/service-page bottom CTA. It
  stays hidden until the visitor scrolls, then enters with reduced-motion-safe
  movement using CMS-managed copy, optional brand logo, up to three ordered
  support points with optional icons, up to three trust logos, supporting text,
  and link. The full-width ice/cloud rail uses navy copy, a dark curved logo
  panel at the left edge, fine support-point dividers, blue document/headset/seal
  artwork when point icons are absent, unboxed trust logos, and a cobalt pill
  CTA in a dark panel with a curved leading cutout at the right edge. The logo
  retains a light backing for contrast. Service titles and point headings stay
  on one line, with smaller descriptions. From `1440px` the desktop content
  shares one row, with the title/points group centered within a `1080px` maximum
  width and support points sized to their content; narrower desktop/tablet widths
  use tighter padding and a compact support-heading row below the title, with
  both corner panels spanning the two rows. In that intermediate layout, point
  descriptions and extra trust logos when points are present are visually hidden.
  CTA supporting text is visually hidden below `1440px`; all remain available to
  screen readers. A decorative shield and slowly rotating blue orbit replace
  the legacy service icon beside the desktop title. The
  shield stays stationary; the orbit pauses while the bar is hidden and is
  static for reduced motion. The graphic stays hidden on compact screens.
  At `820px` and below, a navy single-line title/description row with reduced
  padding pairs with the CTA, above an ice support strip containing the brand
  logo and illustrated CMS points cycling every four
  seconds. Selecting the next highlight or focusing the bar stops automatic
  rotation without a separate pause button; all support points also remain in
  a static screen-reader list. Automatic cycling also stops for hidden bars,
  hover, inactive documents, and reduced motion. Compact-screen visibility waits
  until the entire `#expert-consultation` form is above the viewport and updates when that form
  resizes; scrolling back hides the bar. Desktop and form-disabled pages retain
  the `240px` threshold. Its measured height reserves bottom-page space and
  lifts WhatsApp above it. Existing CMS fields remain unchanged.

`frontend/components/forms/consultation-form.tsx`
: The one reusable consultation form. It owns field state, accessible feedback,
  required-message validation, UTM capture, consent, honeypot, loading state,
  same-origin submission, and redirect. Form copy/trust content comes from the
  global typed Site Setting contract.

`frontend/components/forms/consultation-form-trigger.tsx`
: Small anchor helper for a CTA-only surface that should navigate to the shared
  form instead of duplicating form markup.

## Home components

`frontend/components/home/home-page.tsx`
: Composes the full home page: hero, logo band, service stack, why JR, regulators, metrics, ticker CTA, testimonials, recognitions, FAQ, insights, and closing CTA.

`frontend/components/home/hero.tsx`
: Home hero section. Handles the main headline, rotating words, CTA, and the
  centralized form. The previous team image/supporting-card artwork remains the
  fallback when the CMS disables the form.

`frontend/components/home/trusted-brands-marquee.tsx`
: Shared trusted-brand rail used by the homepage and fixed service pages. It
  rotates editor-selected logos, pauses on hover or keyboard focus, adapts its
  slot count responsively, and exposes a static scrollable list when reduced
  motion is requested.

`frontend/components/home/home.css`
: Home visual details, including the hero, service stack, bands, cards, FAQ,
  and closing CTA. The existing `.contact-ticker` treatment is also reused by
  the fixed service-detail template. Use Tailwind utilities in the TSX for
  ordinary layout/spacing; retain this file for complex layered art,
  pseudo-elements, and animation hooks.

`frontend/components/home/service-stack.tsx`
: Main service tabs/cards section. Uses service category data and service icon fallbacks.

`frontend/components/home/faq.tsx`
: Home FAQ tabs and accordion behavior.

## Editorial components

`frontend/components/editorial/route-hero.tsx`
: Shared hero primitive for editorial routes like About, Careers, and Contact.

`frontend/components/editorial/route-closing-cta.tsx`
: Shared final CTA section for editorial routes.

`frontend/components/editorial/editorial.css`
: Shared About, Careers, and Contact visual details, including their route hero and closing CTA. Route-specific bluefield/ice-surface treatments are kept here instead of in the global stylesheet.

## Route page components

`frontend/components/about/about-page.tsx`
: Renders the About Us page sections: hero, proof stats, mantra, timeline, partnership reasons, pioneers, team, achievements, and CTA.

`frontend/components/careers/careers-page.tsx`
: Renders the Careers page sections: hero, vision/mission, values, culture gallery, openings, benefits, employee stories, FAQ, and CTA.

`frontend/components/contact/contact-page.tsx`
: Renders the Contact page sections: hero, contact methods, office/address content, and CTA.

`frontend/components/legal/legal-page.tsx`
: One responsive, Tailwind-first renderer for all three legal routes. It wraps
  the page in `SitePageShell`, renders a bluefield hero and ice reading surface,
  derives unique section anchors and an accessible sticky navigation list, and
  preserves semantic paragraphs, H2-H4 headings, ordered/unordered lists,
  inline formatting, and allow-listed links. It never injects legacy HTML.

`frontend/components/company-registration/company-registration-page.tsx`
: One fixed Tailwind-first service template for every Company Registration
  route and every fixed category detail route. It renders the bluefield hero,
  optional trusted-brand rail, optional Overview, optional Challenges, Advantages,
  Process, and Why JR sections, optional Extra Content, an optional Written By
  attribution card, an optional YouTube video grid, optional service breakdown,
  an optional results proof panel, an optional ticker CTA,
  native-details FAQ, and shared closing
  CTA without page-specific CSS or legacy markup. The trusted-brand rail reuses
  the homepage design and renders immediately after the hero. Repeatable Extra
  Content entries share one clean, unnumbered ice reading card with centered
  underlined sans headings and reference-style rich prose. When configured, an
  expert CTA header, Related Guides card, and collapsible related-services card
  form a sticky desktop sidebar beside the article and stack below it on smaller
  screens. The content-managed Written By card follows Extra Content; optional
  ordered logos move right to left beside the compact author identity, under
  an editor-managed `logosLabel` caption. The shared mapper uses the typed
  “As seen on” default for older author records. Overview uses a navy-to-ice
  blueprint field and one rounded ice reading card, with a pill eyebrow,
  electric top rule, static orbit artwork, a display heading, and left-aligned
  description. Editors can wrap title words in `*asterisks*` for blue italic
  emphasis without changing the schema; plain titles, existing multi-paragraph
  content, and description Markdown formatting remain intact. YouTube
  videos follow the author card and render in a
  one-column/two-column navy grid. Each visible
  title labels a lazy 16:9 `youtube-nocookie.com` iframe with no autoplay,
  `allowFullScreen`, and `strict-origin-when-cross-origin` referrer policy. The
  results panel renders immediately after Breakdown when present and uses a responsive
  navy/cobalt metric-and-testimonial layout. Optional detail-item icons render
  in Challenges, Advantages, Process, and Why Choose, while optional group
  icons render in Breakdown. Each icon remains stationary inside its themed
  circular holder. The reused `.contact-ticker` renders after Results and
  immediately before FAQ. The optional CMS-enabled sticky CTA is supplied to
  the shared page shell and reveals at the bottom of the viewport after scroll.

`frontend/components/company-registration/service-faq-list.tsx`
: Small client boundary for the shared Corporate and Approval FAQ presentation.
  It keeps native `details`/`summary` accordions, centers lists of up to five,
  switches larger lists to two columns at `900px`, and progressively reveals
  editor-managed questions in batches of ten through an accessible load-more
  control without widening the CMS contract.

`frontend/components/global/global-country-page.tsx`
: Dedicated responsive country-landing template. It renders the CMS-owned hero
  image, title, description and CTA, followed by the ordered certificate cards
  with required logos, descriptions, and links, then the shared closing CTA.
  Certificate links are managed on these country cards and should use the exact
  `/global/<certificate>` destination.

`frontend/components/global/global-certificate-page.tsx`
: Dedicated responsive certificate template. It renders the fixed
  certificate-specific sequence: hero, overview paragraphs, neutral scope
  items, ordered process, JR Compliance role, conclusion, and closing CTA. Both
  Global templates use the Compliance Network theme and shared site shell; they
  are separate from the completed Corporate/Approval template. The certificate
  hero renders the centralized `ConsultationForm` only when
  `site.leadForm.enabled` is true.

## Data fallbacks

`frontend/data/homepage-fallback.ts`
: Typed local fallback for the home page and shared chrome. Its navbar includes
  nested categories and links for Corporate, Approval, and Global so the menu
  remains complete while Strapi is unavailable or an older CMS record is
  awaiting migration. Its footer legal links point to the three completed
  routes, and its consultation privacy link points to `/privacy-policy`.

`frontend/data/about-page-fallback.ts`
: Typed local fallback for About Us content.

`frontend/data/careers-page-fallback.ts`
: Typed local fallback for Careers content.

`frontend/data/contact-page-fallback.ts`
: Typed local fallback for Contact Us content.

`frontend/data/legal-pages-fallback.ts`
: Typed, normalized fallback for Privacy Policy, Terms and Conditions, and
  Purchase and Billing. It exports `fallbackLegalPages`, `legalPageSlugs`, and
  `legalPageFallback`, preserves ordered sections and a restricted semantic
  Blocks subset, and stays identical to
  `cms/src/seed/legal-pages.json` for CMS migration parity.

`frontend/data/company-registration-pages-fallback.ts`
: The normalized content source for the nineteen approved legacy Company
Registration pages. It exports the exact route slugs and a fixed content
shape shared by routing, sitemap generation, Strapi fallback mapping, and the
local CMS seed mirror.

`frontend/data/mca-service-pages-fallback.ts`
: The normalized content source for the first approved MCA Services legacy
route, DSC. It uses the same fixed service-detail shape while its dedicated
Strapi collection remains separate from Company Registration.

`frontend/data/import-export-service-pages-fallback.ts`
: The complete normalized IEC Code content from the approved legacy source.
It is the first offline-safe record for the dedicated Import Export Service
collection; later records are CMS-only by default.

`frontend/data/government-license-certification-pages-fallback.ts`
: The complete normalized Ayush License content from the approved legacy
source. It is the first offline-safe record for the dedicated Government
License & Certification collection; later records are CMS-only by default.

`frontend/data/ipr-service-pages-fallback.ts`
: The complete normalized Trademark Registration content from the approved
legacy source. It is the first offline-safe record for the dedicated IPR
Services collection; later records are CMS-only by default.

`frontend/data/fssai-service-pages-fallback.ts`
: The complete normalized FSSAI Basic Registration content from
`site/corporate/fssai-certificate.html`. The legacy WPC certification link is
not used because it contains unrelated WPC ETA content. Later FSSAI records are
CMS-only by default.

`frontend/data/sebi-business-registration-pages-fallback.ts`
: The complete normalized Portfolio Manager Registration content from the
approved legacy source. It is the first offline-safe record for the dedicated
SEBI Business Registration collection; later records are CMS-only by default.

`frontend/data/tax-accounting-pages-fallback.ts`
: The complete normalized GST Registration content from the approved legacy
source. It is the first offline-safe record for the dedicated Tax and
Accounting collection; later records are CMS-only by default.

`frontend/data/labour-compliance-pages-fallback.ts`
: The complete normalized Shop & Establishment Registration content from the
approved legacy source. It is the first offline-safe record for the dedicated
Labour Compliance collection; later records are CMS-only by default.

`frontend/data/fund-raising-pages-fallback.ts`
: The complete normalized MSME Registration content from the approved legacy
source. It is the first offline-safe record for the dedicated Fund Raising
collection; later records are CMS-only by default.

`frontend/data/bureau-indian-standards-pages-fallback.ts`
: The complete normalized ISI Certification content from
  `site/approval/isi-certificate.html`. It is the first offline-safe record for
  the dedicated Bureau of Indian Standards collection; later records are
  CMS-only by default.

`frontend/data/pollution-advisory-pages-fallback.ts`
: The complete normalized EPR Certification content from
  `site/approval/epr-certification.html`. It is the first offline-safe record
  for the dedicated Pollution Advisory collection; later records are CMS-only
  by default.

There are deliberately no fallback modules for Telecommunication Engineering
Centre, Wireless Planning and Coordination, Bureau of Energy Efficiency,
CDSCO Registration, AERB Approval, LMPC Certification, or STQC. Those seven
families begin empty in Strapi and every page in them is CMS-only.

There are also no fallback modules for `global-country-page` or
`global-certificate-page`. Editors create every country and certificate record
directly in Strapi. The dynamic route files and shared UI templates exist, but
they render no local or placeholder content.

The existing fallback files keep their implemented routes working when Strapi
is offline. They also document the expected content shape for
editors/developers. Their approved Overview, Challenges, Advantages, Process,
Why Choose, and Breakdown data remains intact even though those fields are optional for
published CMS records. Optional service-page trusted logos, Extra Content and
its three sidebar fields, Written By attribution/logos, YouTube videos, results
content, ticker content, sticky-bar content, detail-item
icons, and Breakdown group icons are not added to fallback or seed mirrors;
existing pages remain unchanged until editors populate and publish those CMS
fields.

The exported `defaultWrittenByLogosLabel` in the Company Registration fallback
module supplies only the default author-logo caption; it adds no author, logo,
sticky-bar, or service-page records to any fallback/seed mirror.

## Library files

`frontend/lib/types.ts`
: The main TypeScript content contract. Defines shared link, navigation, site
  settings, footer, SEO, editorial pages, the three fixed `LegalPageSlug`
  values, and the legal paragraph/heading/list/inline Blocks nodes, plus the
  fixed named Company Registration, MCA Services, Import Export Service, and
  Government License & Certification, IPR Services, FSSAI, and SEBI Business
  Registration, Tax and Accounting, Labour Compliance, Fund Raising, Bureau of
  Indian Standards, Pollution Advisory, Telecommunication Engineering Centre,
  Wireless Planning and Coordination, Bureau of Energy Efficiency, CDSCO
  Registration, AERB Approval, LMPC Certification, and STQC service-detail
  models, including optional trusted logos and Overview; optional Challenges, Advantages,
  Process, and Why Choose sections; the service-page YouTube video section;
  optional Extra Content entries and its expert-header/guide/service sidebar;
  optional Written By attribution and its ordered logos;
  optional Breakdown and results proof; optional
  detail-item and Breakdown group icon URLs, ticker CTA, and sticky CTA. It also defines the
  separate
  `GlobalCountryPageData` /
  `GlobalCountryPageContent` and `GlobalCertificatePageData` /
  `GlobalCertificatePageContent` contracts used only by the Global templates.

`frontend/lib/strapi.ts`
: Server-side Strapi v5 adapter. Builds explicit populate queries—including
  `headerMenu.categories.links` and every nested registration-page component—
  fetches published single types or exact-slug entries from all nineteen fixed
  service-detail collections, converts media URLs, and safely falls back when
  known local fallback data is available. It omits missing or malformed
  optional Overview, card sections, trusted-logo, Extra Content, sidebar,
  Written By/logo, service-video, breakdown, results, icon, ticker, and sticky-bar fields,
  explicitly populates their nested media/components, and normalizes accepted
  HTTPS single-video YouTube URLs to `youtube-nocookie.com` embed URLs. The
  separate legal-page query allows
  only the three fixed slugs, requests published content, explicitly populates
  ordered `sections` plus `seo.shareImage`, applies the `jr-legal-pages` tag,
  and strictly maps supported Blocks before falling back to complete local
  legal content. Later CMS-only category records are strictly validated before
  rendering. The two Global collections have their
  own explicit hero, card, CTA, SEO, text-item, process, and media populate
  trees and strict mappers; they are filtered by exact route segments, request
  only `status=published`, convert media URLs to absolute CMS URLs, and never
  use `populate=deep` or a local page fallback.

`frontend/lib/registration-markdown.ts`
: Mirrors the core Strapi Rich Text Markdown behavior, including visible line
  breaks and inline HTML used for underline, then sanitizes the generated HTML.
  It allow-lists links and images, rejects unsafe URL schemes, and adds safe
  external-link and lazy-image attributes before rendering. Relative Strapi
  Media Library `/uploads/` URLs resolve against the server-only `STRAPI_URL`.
  Its Extra Content article path also converts pasted check-prefixed lines into
  semantic unordered lists and preserves the common pasted-article hierarchy by
  promoting standalone questions and short labels that introduce those lists.

`frontend/lib/content.ts`
: Small route-facing content loader. Exposes functions used by pages to get
home/about/careers/contact content, the cached fixed `getLegalPage` loader, plus
cached pages and slug discovery for all nineteen fixed service-detail
collections. The legal loader combines the matching typed fallback with shared
fallback chrome and the published exact-slug CMS record. The seven empty
Approval families pass no page fallback to the Strapi adapter. It also exposes
cached Global country and certificate loaders as `getGlobalCountryPage`,
`getGlobalCountrySlugs`, `getGlobalCertificatePage`, and
`getGlobalCertificatePaths`. Unavailable or incomplete Global content stays
`null`, and discovery returns no Global path when Strapi is unavailable.

`frontend/lib/service-route-config.ts`
: Internal category metadata shared by routing, link normalization and lead
  classification, plus validation of single country/slug segments.

`frontend/lib/global-routes.ts`
: Unique Global slug discovery and resolution across country and certificate
  collections, with exact legacy country lookup for compatibility redirects.

`frontend/lib/public-paths.ts`
: Direct family URL normalization for CMS/fallback link fields, unique final-slug
  resolution for nested CMS identities, and query-preserving redirect paths.

`frontend/lib/service-routes.ts`
: Typed registry for the nine Corporate and ten Approval category identifiers,
  labels, content types, page loaders, and slug loaders. It builds categorized
  canonical paths and resolves unique legacy service paths for permanent 308
  redirects without changing CMS-managed service slugs.

`frontend/lib/page-metadata.ts`
: Converts page SEO data into Next metadata. Each static legal route supplies
  its fixed pathname; when `SITE_URL` is configured the helper emits an
  absolute canonical from that path or a site-relative CMS override, while an
  editor-provided absolute canonical remains authoritative. Corporate and
  Approval canonical routes force their categorized pathname so legacy CMS
  canonical values cannot reintroduce a flat service URL. It also emits
  page-specific keywords and uses the effective canonical URL for `og:url`.

`frontend/lib/site-url.ts`
: Resolves the public site URL from environment values, used for canonical URLs and sitemap metadata.

`frontend/lib/link-props.ts`
: Converts CMS link targets into safe anchor props. Adds `rel="noreferrer"` for new-tab links.

`frontend/lib/youtube.ts`
: Pure allow-list normalizer for service-page videos. It accepts supported
  HTTPS single-video YouTube URL shapes, validates the 11-character video ID,
  and returns a parameter-free `youtube-nocookie.com` embed URL or `null`.

`frontend/lib/leads.ts`
: Pure consultation validation, phone/path normalization, lead-type routing,
  and exact webhook payload construction. Focused tests cover this contract.

`frontend/lib/lead-rate-limit.ts`
: Bounded in-memory fixed-window protection for the current single frontend
  process. Production also requires the documented Nginx/edge limit.

## Tests

`frontend/tests/legal-pages.test.ts`
: Verifies exact fallback/CMS mirror parity, the three fixed slugs, approved
  paragraph/heading/list hierarchy and contact details, exclusion of Webflow
  and encoding artifacts, fallback and CMS-managed footer destinations, the
  fixed Draft and Publish schema, all three metadata route files, explicit
  Strapi population, matching signed `jr-legal-pages` tags, safe Site Setting
  migration wiring, and fixed sitemap inclusion.

`frontend/tests/service-detail-content.test.ts`
: Preserves the existing service fallback/seed parity checks and verifies that
  all nineteen schemas expose the four optional card sections, trusted-logo
  relation, Extra Content and its three sidebar fields, Written By, and the other optional
  top-level components in the fixed order, including the bounded results
  contract, optional icon media across the five intended card
  sections, explicit population, safe mapper behavior, semantic results markup,
  shared marquee reuse, and accessible lazy iframe attributes.

`frontend/tests/registration-markdown.test.ts`
: Verifies Strapi Markdown headings, line breaks, emphasis, lists, quotes,
  underline, links, code, and images, plus removal of unsafe HTML and URL schemes.

`frontend/tests/youtube.test.ts`
: Covers every supported YouTube URL shape and rejects non-HTTPS, unsafe-host,
  playlist-only, channel, malformed, and bare-ID inputs.

## Public assets

Everything under `frontend/public/` is served directly from the site root.

`frontend/public/images/jr-logo.svg`
: Header logo.

`frontend/public/images/jr-footer-logo.svg`
: Footer logo.

`frontend/public/images/team.webp`
: Home hero team image.

Client logos in `frontend/public/images/`
: `tata-play.svg`, `newline.svg`, `lipi.webp`, `toray.svg`, `sony.svg`, `sennheiser.svg`, `healthify.svg`, `kaon.svg`, `halton.svg`, and `lenovo.svg`. Used in the trusted brands/logo band.

`frontend/public/images/services/`
: Original approved legacy service/flag SVG assets. Keep these as archival approved shapes.

`frontend/public/images/services-blue/`
: Blue-theme versions of the service/flag SVGs used by the current Compliance Network theme.

`frontend/public/images/about/`
: About page media: hero/team image, mantra images, team photos, and achievement logos.

`frontend/public/images/careers/`
: Careers page media: culture gallery images and employee testimonial portraits.

`frontend/public/images/contact/`
: Contact page icons for phone, email, and location.

## Generated folders

`frontend/node_modules/`
: Installed npm packages. Generated by `npm install` or `npm ci`; do not edit.

`frontend/.next/`
: Next.js build/dev output. Generated by `npm run dev` or `npm run build`; do not edit.

## Important rules for future changes

- Prefer Tailwind utilities for new layout, spacing, typography, sizing, color, borders, and responsive styling. The approved color tokens are exposed to Tailwind in `app/globals.css`.
- Keep `app/globals.css` global. Put bespoke visual work beside the component that owns it; reserve CSS for complex gradients, pseudo-elements, masking, and keyframes where utilities would be less clear.
- Keep editable content, links, order, and media in Strapi or typed fallback files.
- Keep layout, animation, interaction, and theme styling in Next components/CSS.
- Do not expose `STRAPI_API_TOKEN` to the browser. It must stay server-only.
- Do not import Webflow CSS/JS/markup from `site/`.
- Use `theme.md` as the visual contract before changing UI.
- For service pages, validate real destinations before changing `#services` links into route links.
