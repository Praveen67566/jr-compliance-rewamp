# Campaign GTM change and published container review

Reviewed 1 December 2026. Only frontend files are changed. The public published
container was downloaded for inspection; no GTM, Google Ads, Meta, CMS, hosting,
deployment or production settings were edited.

## Frontend scope

- `/ads/bis-certification` and `/thank-you` render one native inline bootstrap in
  their server HTML. It loads `GTM-K938HN3` directly in the main document,
  independently of consent. There is no GTM noscript or sandbox iframe on these
  pages. A per-document guard prevents duplicate initialization.
- Google Consent Mode defaults are denied before the container starts. The
  existing PrivacyProvider supplies validated updates, including GPC, renewal,
  rejection and cross-tab changes. Existing CTA event publishers keep their
  current permission checks and payloads.
- The separate Meta base remains conditional on both analytics and marketing.
  Its initial queue rejects tracking commands and grant attempts without that
  permission, and deduplicates pixel initialization and PageView commands from
  the app and container. Denied events are discarded rather than queued for
  a later grant. Withdrawal sends Meta revoke and Google denied signals.
- Every other route retains the original isolated GTM/Meta loader, permission
  requirements, event bridge and iframe destruction on withdrawal.
- A client-side transition into, out of, or between campaign routes finishes
  with a reload at the destination. This gives the destination one fresh vendor
  execution context, stops parent-page SDKs from surviving onto ordinary pages,
  and runs the existing URL/page-load triggers on the thank-you page. Existing
  form submission, payload, destination, navigation and page content are retained.
  Anchor/hash changes within a page do not reload it.
- No new conversion event or conversion deduplication contract was introduced.
  The published container still owns conversion counting.

## Public published snapshot

Source: `https://www.googletagmanager.com/gtm.js?id=GTM-K938HN3`.
Resource version: **115**. It contains **67 tag entries**, including **18 paused
entries**, plus internal click/form/visibility listeners. Download SHA-256:
`5505878d62d7cf7543ac66feb47041b02911aedf3774c4f53facca629f0ec830`.
This is an inspection of the public runtime, not an authenticated workspace
export; editable tag names, account configuration and reporting were not verified.

| Integration | Published findings |
| --- | --- |
| GA4 | Google tag `G-VMXMRSQVMQ` (tag 49), automatic `send_page_view=true`, plus six GA4 event tags. The frontend does not add a second GA4 config or page-view command on campaign pages. |
| Google Ads | Google tag `AW-715725911` (72), remarketing (62), conversion linker (4), user-provided data (83) and 13 conversion tags. Tag 3 targets conversion ID `591316613` on the page-load event; tag 47 contains `71572911`. These account/trigger choices are left unchanged. |
| Meta | Pixel `1027798165813441`. Base HTML tag 52 is paused, while HTML PageView tag 66 is active on page load and expects `fbq` from the website. Meta template tags 92/93/94 initialize/track Lead, call and WhatsApp events. This is why the frontend keeps one consent-controlled base queue and deduplicates init/PageView. |
| Clarity | Both custom HTML tag 21 (`9upcmg8rf0`) and template tag 104 (`ynt4n19eox`) run on page load. Two projects may capture overlapping sessions. No additional Clarity loader is added by the frontend. |
| Other | Fraud Blocker tag 51 and OpenAI pixel tag 100 run on page load. Three additional OpenAI event tags are present. Legacy Universal Analytics tags reference `UA-159043050-1`. |

## GTM account issues and verification limits

1. **Per-tag consent review remains necessary.** The inspected custom HTML tags
   start on `gtm.js`; explicit additional consent requirements are absent from
   those published tag entries. Google denied signals alone do not block arbitrary
   custom HTML, Clarity, Fraud Blocker or OpenAI pixels. Direct loading therefore
   does not preserve the campaign pages' previous guarantee of zero optional
   vendor requests before consent, or complete execution-context destruction on
   withdrawal. Main-page tags can access the actual page DOM/storage. The Meta
   queue controls app-mediated commands, not arbitrary SDK behavior or a future
   container that replaces globals. GTM owner changes and vendor verification are
   needed for equivalent enforcement. Page-load Meta conversion commands that
   run while permission is denied are discarded; the owner must review when
   those conversion tags should fire after a later grant. Ordinary routes keep
   the original isolation and withdrawal behavior.
2. **Duplicate reporting can originate inside the container.** Review the two
   Clarity projects and the all-pages Ads conversion independently of the single
   frontend GTM installation. The frontend cannot certify account-level event
   deduplication or reporting without those settings being checked.
3. **Legacy triggers do not all match the new pages.** The BIS GA4 tags use
   `leads.jrcompliance.com/bis-certificate` and
   `leads.jrcompliance.com/thank-you-bis`; tag 39 uses `/thanks-bis`. These do not
   match `/ads/bis-certification` or `/thank-you`. The `all_web_lead` rule requires
   both `thank-you` and `thankyou` to occur in the URL. Existing WhatsApp rules
   also reference legacy phone numbers/URLs. These triggers were not rewritten.
4. Ads tag 80 and Meta tag 92 do match `/thank-you`. URL-based triggers can run
   on direct visits and refreshes, not only verified form submissions. This
   change does not assert one conversion per successful enquiry.
5. The current privacy copy/policy was not rewritten. The GTM owner should align
   the campaign-page configuration with the published promises before release.
   Google tags in advanced consent mode may send cookieless signals while denied.
   See [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)
   and [GTM consent settings](https://support.google.com/tagmanager/answer/10718549).

## Validation

Browser checks replace vendor responses and the lead transport with local
fixtures. They establish frontend loading, consent signaling, event queues and
navigation behavior, not delivery to actual vendor accounts. No real enquiry is
submitted.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed. |
| `npm run build` | Passed; 268 static pages generated. Both campaign routes retain static generation. |
| `npm test` | All 188 unit tests passed. |
| Existing Chrome browser suites | All 46 existing accessibility/privacy, consent-enforcement and BIS ad scenarios passed. |
| New campaign suite in development | All five scenarios passed, covering HTML, initial/rejected/saved permission, acceptance/withdrawal/reacceptance, GPC, Meta queue deduplication, and form/Back navigation across modes. The first run exposed a test fixture attempting to fill a collapsed optional message field; the fixture was corrected and all five scenarios rerun successfully. |
| New campaign suite against the optimized build | All 25 checks passed across desktop Chrome, Firefox, WebKit, Pixel 7 and iPhone 13 emulations, using a temporary project override without changing the shared Playwright configuration. |
| Generated production HTML inspection | Exactly one native campaign bootstrap, containing `GTM-K938HN3`, in each campaign page; none in `/contact-us` or `/about-us`. |
| `git diff --check` | Passed. |

Only frontend source, focused tests and these audit notes are changed. Generated
Next.js declaration references are restored after validation. The user's concurrent
`bootstrap.md` edit is preserved. The site has not been deployed.

## Changed files

- `app/ads/bis-certification/page.tsx`
- `app/thank-you/page.tsx`
- `components/privacy/google-tag-manager.tsx`
- `components/privacy/campaign-tag-manager.tsx` (new)
- `lib/campaign-tracking.ts` (new)
- `tests/browser/bis-ads.spec.ts`
- `tests/browser/campaign-gtm.spec.ts` (new)
- `docs/cookie-tracking-audit.md`
- `docs/campaign-gtm-audit.md` (new)
