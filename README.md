# Prestige Carry Limited — Website

The official website for **Prestige Carry Limited**, a digital services agency offering Digital Marketing, Website Development and Graphic Design.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS** and **Lucide** icons. Fonts are self-hosted with Fontsource, so the site makes no third-party font requests.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us (mission, vision, values, approach, owner) |
| `/services` | Services overview |
| `/services/digital-marketing` | Digital Marketing |
| `/services/website-development` | Website Development |
| `/services/graphic-design` | Graphic Design |
| `/portfolio` | Portfolio: real projects (once added) plus a filterable "What we deliver" showcase |
| `/faqs` | FAQs, grouped by topic |
| `/contact` | Contact form and email |
| `/privacy-policy` | Privacy Policy |
| `/terms-of-service` | Terms of Service |
| `/refund-policy` | Refund & Cancellation Policy |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image` | Generated SEO assets |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Your live domain, e.g. `https://www.example.com`. Used for canonical URLs, the sitemap, Open Graph tags and schema. On Vercel it falls back to the project's production URL. |
| `RESEND_API_KEY` | For form delivery | API key from [Resend](https://resend.com). |
| `CONTACT_FROM_EMAIL` | For form delivery | Sender address on a domain you've verified in Resend, e.g. `Prestige Carry Website <website@your-domain.com>`. |
| `CONTACT_TO_EMAIL` | Optional | Inbox that receives enquiries. Defaults to `Prestigecarrylimited1@gmail.com`. |

## Contact form: setup required

The form validates input on both the client and the server and has loading, success and error states. **Until `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are set, messages are not delivered.** In that case the form tells visitors so and offers a pre-filled email link instead. It never claims that a message was sent.

To turn on delivery:

1. Create a free account at [resend.com](https://resend.com).
2. Add and verify your domain under **Domains** (this means adding DNS records).
3. Create an API key under **API Keys**.
4. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in your hosting provider's environment variables, then redeploy.
5. Submit a test enquiry and check the inbox.

For a quick test before your domain is verified, you can use `onboarding@resend.dev` as the sender. Resend only delivers those test emails to your own Resend account address.

Spam protection includes a hidden honeypot field, a minimum fill-time check, per-IP rate limiting, strict server-side validation and a payload size limit. If spam becomes a problem, you can add Cloudflare Turnstile or hCaptcha in `src/components/ContactForm.tsx` and `src/app/api/contact/route.ts`.

The endpoint is `src/app/api/contact/route.ts`. It calls Resend's HTTP API directly, so no SDK is needed. To use a different provider, change the `fetch` call there.

## Updating content

- **Company details** (name, owner, email, navigation): `src/lib/site.ts`
- **Phone, registered address, company number, country of registration**: the `company` object in `src/lib/site.ts`. Each value appears in the footer, the contact page, the legal pages and the schema markup as soon as it is filled in, and stays hidden while empty. Only enter real details.
- **FAQs**: `src/data/faqs.ts`
- **Portfolio**: `src/data/portfolio.ts`. `projects` holds real client work and is empty for now. Add entries there and a "Recent projects" section appears on the Portfolio page and homepage automatically. You can put images in `public/portfolio/` and set `image`. `offerings` describes the types of work we deliver and is not presented as client projects.
- **Service page content**: `src/app/services/*/page.tsx`
- **Legal pages**: `src/app/privacy-policy`, `src/app/terms-of-service` and `src/app/refund-policy`. The "last updated" date is in `src/lib/legal.ts`. They include business policy choices (30-day quote validity, 14-day payment terms, 30 days' notice for monthly services, refund timings) that you should confirm match how you work. Having a legal professional review them is still recommended.
- **Testimonials**: there is no testimonials section, because none were supplied. Add one only with real, permission-granted testimonials.
- **Brand colours and fonts**: `tailwind.config.ts` and `src/app/globals.css`

## Deployment

### Vercel (recommended)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The framework is detected as Next.js automatically.
3. Add the environment variables listed above.
4. Deploy, then connect your custom domain under **Settings → Domains**.
5. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

### Other Node hosts (Netlify, Render, Railway, a VPS, etc.)

```bash
npm ci
npm run build
npm start        # serves on port 3000 (override with -p or the PORT variable)
```

The contact form needs a server runtime, so a purely static export won't deliver form submissions.

### After launch

- Submit `https://your-domain/sitemap.xml` in Google Search Console.
- If you add analytics or advertising pixels, update the Privacy Policy and add a cookie consent banner if your jurisdiction requires one.

## Project structure

```
src/
  app/                 routes, metadata, sitemap, robots, OG image, API route
  components/          Header, Footer, UI primitives, visuals, forms, templates
  data/                FAQs and portfolio content
  lib/                 site config, SEO and schema helpers, contact validation
```
