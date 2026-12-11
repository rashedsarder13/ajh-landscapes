# AJH Landscapes Ltd website

A one-page marketing site for AJH Landscapes Ltd, a landscaping company in
Bletchley, Milton Keynes. Built with Next.js (App Router), React, TypeScript
and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
```

## Before launch

Copy `.env.example` to `.env.local`, or set the same variables with your host.

1. **Domain.** Set `NEXT_PUBLIC_SITE_URL`, then rebuild. Until then the site is
   treated as a preview: it carries a `noindex` tag and leaves out the canonical
   URL and sitemap entry.
2. **Quote form.** Configure one destination:
   - **Email:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
     Verify the sending domain in [Resend](https://resend.com) first.
   - **Webhook:** `CONTACT_WEBHOOK_URL`, for any service that accepts a JSON
     POST, such as Formspree, Zapier, Make or a CRM.

   With neither set, the form tells the visitor that nothing was sent and offers
   call and text buttons instead. Send a test enquiry after configuring it.
3. **Photos.** Replace the stock images (see below).
4. **Privacy notice.** The form collects personal data, so the business needs a
   privacy notice. None has been written for it.

The form has a hidden spam trap but no rate limiting. Add that at the host or
firewall if spam becomes a problem.

## Editing content

| What | Where |
| --- | --- |
| Phone, address, rating, links, process steps | `src/content/business.ts` |
| Services | `src/content/services.ts` |
| Portfolio | `src/content/projects.ts` |
| Colours, type, spacing | `src/app/globals.css` |

**Rating.** The score, review count and "as reported in" date sit together in
`business.ts`. Update all three at once. The score is also in the meta
description in `src/app/layout.tsx`.

**Reviews.** `verifiedReviews` in `business.ts` is empty because full review text
and names could not be verified. Add real reviews with a link to the original
and they appear on the page.

## Replacing photos

Every photo is in `src/assets/images/` (`brand`, `services`, `projects`). Save a
new JPG over an existing file, keeping its name, then update its `alt` text.
Landscape images of at least 2000px wide work best.

For portfolio photos, also set `illustrative: false` in `projects.ts` once the
photo shows a real AJH Landscapes job. That removes its "Illustrative" label, and
the notices above the gallery and in the footer go when none are left.

Sources for the current photos are in `src/assets/images/CREDITS.md`.
