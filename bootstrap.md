# Bootstrap instructions

Read this file before making changes in this repository.

## First steps

1. Read `context.md`.
2. Read `theme.md`.
3. If working on frontend, read `explaner_frontend.md`.
4. If working on CMS, read `explainer_cms.md`.
5. If changing production/deployment behavior, read `prod.md`.

## Main rule

Do not change everything. Do not redesign the whole project. Do not change the folder structure unless I clearly ask for it.

Make only the smallest safe change needed for the request.

## Project boundaries

- `frontend/` is the active Next.js app.
- `cms/` is the active Strapi CMS.
- `site/` is a legacy Webflow export and must be treated as read-only.
- Use `site/` only for approved content/media reference.
- Do not import Webflow CSS, JavaScript, classes, or `data-wf-*` markup into the new frontend.

## Frontend rules

- Keep the existing Next.js App Router structure.
- Keep shared layout in `components/site-page-shell.tsx`.
- Keep shared navbar in `components/site-header.tsx`.
- Keep shared footer in `components/site-footer.tsx`.
- Keep page content loading through `lib/content.ts` and `lib/strapi.ts`.
- Keep TypeScript contracts in `lib/types.ts`.
- Keep fallback content in `data/*-fallback.ts`.
- Keep public service URLs at `/corporate/[slug]`, `/approval/[slug]`, and
  `/global/[slug]`, with no category or country segment. Categories remain
  internal CMS/navigation groups. Preserve shared templates and typed contracts.
- Match the Compliance Network theme from `theme.md`.
- Do not create a new color palette.
- Do not hard-code editor-managed copy in components if it belongs in Strapi/fallback data.

## CMS rules

- Strapi is connected and must be respected.
- Do not expose `STRAPI_API_TOKEN` to the browser.
- Do not rename `STRAPI_API_TOKEN`.
- Do not use `NEXT_PUBLIC_*` for CMS secrets.
- Keep Strapi REST population explicit in `frontend/lib/strapi.ts`.
- Do not replace explicit populate paths with `populate=deep`.
- Keep editable content, links, order, SEO, and media in Strapi/fallback data.
- Use the dedicated `company-registration-page` collection for those service
  routes; do not turn it into a generic page builder or dynamic zone.
- If a CMS schema changes, update all related files together:
  - `cms/CONTENT_MODEL.md`
  - CMS schema files
  - `frontend/lib/types.ts`
  - `frontend/lib/strapi.ts`
  - relevant `frontend/data/*-fallback.ts`

## Styling rules

- Follow `theme.md`.
- Use navy, cobalt, electric blue, sky blue, ice blue, and cool white.
- Do not introduce random accent colors.
- Use Tailwind utilities first for layout, spacing, typography, sizing, responsive states, borders, and palette use.
- Keep `frontend/app/globals.css` limited to Tailwind theme tokens, resets, shared primitives, anchor offsets, and reduced-motion behavior.
- Keep only design-specific CSS that Tailwind cannot express clearly (layered blueprint artwork, pseudo-elements, and keyframes) in the stylesheet colocated with its owner. Do not add page-specific selectors back to `globals.css`.
- Keep responsive behavior for desktop, tablet, and mobile.
- Preserve accessibility: focus states, keyboard behavior, readable contrast, and reduced-motion support.

## Change safety

- Do not refactor unrelated files.
- Do not remove existing user changes.
- Do not run destructive Git commands.
- Do not edit generated folders like `node_modules/`, `.next/`, `.tmp/`, `dist/`, or `build/`.
- Do not commit secrets, local databases, uploads, or `.env` files.

## Validation

After frontend changes, run:

```bash
cd frontend
npm run typecheck
npm run build
```

After CMS changes, run:

```bash
cd cms
npm run build
```

If a command cannot be run, clearly explain why.

## How to respond to my prompts

- First understand the existing structure.
- Then make the requested change.
- Keep the work scoped.
- Tell me what files changed.
- Tell me what validation passed or failed.

## Prompt:-

Now there are few changes:-

Now see there is no tracking in this website so i want when someone click on floating whatsapp icon or calling icon there is to be tracking.

For To establish the tracking read below:-

The new JR Compliance site can send click events directly to the existing Testhook dashboard. I verified that both https://www.jrcompliance.com and https://jrcompliance.com pass the live CORS preflight for both endpoints. These events measure clicks on contact links. Measuring connected calls or sent WhatsApp messages would require data from the respective provider.
Website action	Send a JSON POST to	View the event
Visitor clicks a tel: link	https://testhook.jrcompliance.com/call	Calls dashboard
Visitor clicks a WhatsApp link	https://testhook.jrcompliance.com/whatsapp	WhatsApp dashboard


Both POST endpoints are public and expect Content-Type: application/json. Dashboard login is only needed to view the records. [Event routes (line 19)](/var/www/testhook-jr/routers/eventRoutes.js:19)
Call payload
{
  "event_info": "call_click",
  "page_name": "Home",
  "text": "Call JR Compliance",
  "metadata": {
    "button_location": "navbar",
    "page_url": "https://www.jrcompliance.com/",
    "pathname": "/",
    "phone_number": "+911800121410410",
    "utm_source": "google",
    "utm_medium": "cpc",
    "utm_campaign": "jr-compliance"
  }
}
- event_info must be exactly call_click. Set text to the button label or displayed phone number, and take phone_number from the tel: link.
- metadata is required. The only accepted button_location values today are navbar and navbar_mobile. The new homepage also has a footer phone link. To track that click with its actual placement, add footer to the Testhook call schema first. The current API returns 400 for that value. JR Compliance homepage · [Call payload schema (line 32)](/var/www/testhook-jr/validations/eventSchema.js:32)
- The three UTM fields are optional. Omit them when empty. The call schema rejects extra fields, including extra keys inside metadata. [Call payload schema (line 32)](/var/www/testhook-jr/validations/eventSchema.js:32)
WhatsApp payload
{
  "event_info": "whatsapp_click",
  "page_name": "Home",
  "text": "Chat on WhatsApp",
  "metadata": {
    "button_location": "floating_widget",
    "page_url": "https://www.jrcompliance.com/",
    "pathname": "/",
    "whatsapp_number": "919266450125",
    "utm_source": "google",
    "utm_medium": "cpc",
    "utm_campaign": "jr-compliance"
  }
}
event_info, page_name, and text are required. The example uses whatsapp_click as a consistent event name and floating_widget for the homepage’s floating button. text can be the button label or the configured prefilled message. WhatsApp metadata is optional and accepts custom keys such as whatsapp_number. The dashboard reserves the call_click event name for Calls. [WhatsApp payload schema (line 21)](/var/www/testhook-jr/validations/eventSchema.js:21) · [Dashboard event queries (line 60)](/var/www/testhook-jr/services/eventService.js:60)
Website wiring and verification
Attach one handler per contact link. Build page_name, page_url, and pathname from the page where the visitor clicked. Read the UTM values from the landing URL and retain them through navigation if you want campaign attribution on later pages. Send the tracking request in the background so the link opens immediately.
function trackContactClick(channel, payload) {
  void fetch(`https://testhook.jrcompliance.com/${channel}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    keepalive: true,
    body: JSON.stringify(payload),
  })
    .then((response) => {
      if (!response.ok) console.warn("Contact tracking failed", response.status);
    })
    .catch((error) => console.warn("Contact tracking request failed", error));
}
Call trackContactClick("call", payload) or trackContactClick("whatsapp", payload) from the corresponding click handler and let the existing link open normally. After integration, click each button once, look for POST 201 Created in DevTools, and match the response id to the newest dashboard row. An OPTIONS 204 only confirms CORS. A 400 response includes a fields object that identifies invalid payload fields. [Call response (line 31)](/var/www/testhook-jr/controllers/callController.js:31) · [WhatsApp response (line 31)](/var/www/testhook-jr/controllers/eventController.js:31)