# Serenia Reiki Platform: Implementation PRD

Version 1.0 · 27 November 2026 · Status: Ready for build · Framework: Next.js · Theme: light mode only

Brand name, practitioner name and prices are placeholders until confirmed (see section 16).

## 1. Overview

### 1.1 Product summary
A web platform that lets a Reiki healer present her practice professionally, take paid bookings, manage clients, teach courses, sell products, and later grow into a multi-practitioner business.

### 1.2 Problem
- Healers manage bookings through WhatsApp chats, paper forms, UPI screenshots and personal calendars. This is slow, error-prone and does not scale.
- Generic platforms (Mindbody, Vagaro, Fresha, Acuity, Calendly, Jane, Practice Better) are built for salons, clinics or general scheduling. They are mostly priced in USD, lack UPI, GST invoicing and WhatsApp-first communication, and have no Reiki-specific features such as consent forms, distance sessions or attunement courses.
- Holistic-specific tools exist (Flowdara, SoulAdvisor) but target the US and Canada.

### 1.3 Goals
- G1. A calm, professional website that builds trust and converts visitors into bookings.
- G2. Automate booking, payment, reminders and invoices end to end.
- G3. One dashboard for the healer to run the whole business.
- G4. New revenue streams: packages, memberships, courses, shop.
- G5. An architecture that supports several practitioners and locations without a rewrite.

### 1.4 Non-goals
- No medical claims, diagnosis or insurance billing. Reiki is presented as a complementary practice.
- No native mobile apps before V3 (a PWA is used first).
- No dark mode. The product ships in light mode only.
- No third-party healer marketplace before V4.

### 1.5 Success metrics
| Metric | Target |
|---|---|
| Lighthouse mobile (performance / accessibility / SEO) | 90 / 95 / 95 or higher |
| Largest Contentful Paint on 4G | Under 2.5 s |
| Visitor to booking conversion (V2) | 3% or higher |
| Booking wizard drop-off | Under 35% |
| No-show rate after reminders (V2) | Under 8% |
| Admin time spent on scheduling | Down 70% |
| Uptime | 99.9% |

## 2. Users
| Persona | Description | Key needs |
|---|---|---|
| Client (Meera, 34) | Working professional with stress and sleep issues, books from phone | Trust, easy booking, UPI, reminders |
| Distance client (NRI) | Lives abroad, different time zone | Time-zone aware booking, international card payment, video link |
| Student | Wants to learn Reiki Level I, II or Master | Course details, batches, certificate |
| Healer / Owner (Anaya) | Runs the business solo | One dashboard, fewer manual tasks, money visibility |
| Assistant | Handles bookings and messages | Limited access, no clinical notes |
| Associate practitioner (V4) | Joins under the brand | Own calendar, commission reports |

## 3. Release plan
| Version | Theme | Scope | Exit criteria | Estimate |
|---|---|---|---|---|
| V1 | Brand and frontend | Complete public website, design system, booking wizard with real availability rules, booking requests and enquiries stored and emailed, CMS content, SEO, admin-lite request list | Site live, Lighthouse targets met, healer can confirm requests from admin-lite | 5 weeks |
| V2 | Run the business | Auth, live calendar, online payments, GST invoices, WhatsApp/email reminders, CRM, intake forms, session notes, full admin dashboard | Booking to payment to reminder works without manual steps | 8 weeks |
| V3 | Grow revenue | Packages, memberships, gift cards, coupons, courses, shop, client portal, marketing automation, reviews, PWA | Non-session revenue live, repeat bookings measurable | 8 weeks |
| V4 | Scale up | Multi-practitioner, multi-location, commissions, AI assistants, public API, integrations | Second practitioner onboarded without code changes | 8+ weeks |

## 4. Technology stack

### 4.1 Principles
- One TypeScript codebase for frontend and backend, deployed as a single Next.js app.
- Managed services over self-hosting, so one developer can run it.
- India-first: Mumbai or Singapore regions, UPI, GST, WhatsApp, INR.
- Every vendor sits behind a thin adapter so it can be replaced.

### 4.2 Stack decisions
| Layer | Choice | Why | Alternative |
|---|---|---|---|
| Framework | Next.js (latest stable, App Router), React, TypeScript strict | SSG/ISR for SEO pages, Server Components and Server Actions for app logic. Confirm the current major version at kickoff. | None |
| Styling | Tailwind CSS with design tokens | Fast, consistent, small CSS | CSS Modules |
| UI components | shadcn/ui on Radix primitives, lucide-react icons | Accessible, fully ownable code, easy to theme to pastel | Mantine |
| Motion | Motion (Framer Motion) used sparingly | Smooth page and sheet transitions | CSS only |
| Fonts | next/font: Fraunces (headings), Figtree (body) | Elegant yet legible, self-hosted | Cormorant + Inter |
| Forms and validation | React Hook Form + Zod | One schema shared by client and server | Conform |
| Client data | TanStack Query (only where needed) | Caching for portal and admin tables | SWR |
| Database | PostgreSQL on Neon or Supabase (Mumbai/Singapore) | Relational data, exclusion constraints stop double booking | PlanetScale |
| ORM | Prisma with migrations | Type safety, good DX | Drizzle |
| Auth | Auth.js with email magic link, Google, and phone OTP (MSG91) | Low cost, fits Next.js | Clerk, Better Auth |
| CMS | Sanity (hosted) for blog, FAQs, testimonials, gallery, course copy | Healer edits content without developers | Payload CMS |
| Payments | Razorpay (UPI, cards, net banking, wallets), Stripe for international cards | Best India coverage plus global fallback | Cashfree |
| Email | Resend with React Email templates | Simple, good deliverability | Amazon SES |
| WhatsApp and SMS | WhatsApp Business Cloud API (via Interakt or Gupshup), MSG91 for SMS and OTP | Clients live on WhatsApp | Twilio |
| Calendar | Google Calendar API (two-way sync), ICS files | Healer already uses it | Microsoft Graph |
| Video | Google Meet link via Calendar API, Zoom API optional; Mux or Bunny Stream for course video (V3) | No custom video infrastructure | Daily.co |
| Background jobs | Inngest | Reminders, retries, webhooks, scheduled follow-ups | Trigger.dev, QStash |
| Cache and rate limit | Upstash Redis | Serverless friendly, protects forms | Vercel KV |
| File and media storage | Cloudinary or S3 with CDN | Image optimisation and signed URLs for private files | Supabase Storage |
| i18n | next-intl (English, Tamil, Hindi) | Server Component friendly | next-i18next |
| Analytics | Vercel Analytics, GA4, PostHog for funnels | Conversion tracking | Plausible |
| Monitoring | Sentry, uptime monitor, Vercel logs | Catch errors before clients do | Highlight |
| Testing | Vitest, Testing Library, Playwright, axe | Unit, component, end-to-end, accessibility | Cypress |
| Tooling | pnpm, ESLint, Prettier, Husky, GitHub Actions | Consistent quality gates | None |
| Hosting | Vercel (region bom1) plus managed Postgres | Zero-ops previews and rollbacks | AWS Amplify |
| PWA (V3) | Serwist | Installable app, push notifications | next-pwa |
| AI (V4) | Anthropic API behind a server-only adapter | Draft messages, summarise notes | Any LLM |

## 5. Architecture

### 5.1 Rendering strategy
- Marketing pages (home, sessions, about, blog, gallery, FAQ, courses): static generation with ISR, revalidated when CMS content changes via webhook.
- Booking wizard, portal and admin: dynamic Server Components with Server Actions for mutations.
- Webhooks (Razorpay, Stripe, WhatsApp, Google Calendar): Route Handlers with signature verification and idempotency keys.

### 5.2 Folder structure
```
/app
  (site)/            public marketing pages
  (book)/book/       booking wizard
  (portal)/account/  client portal (V2)
  (admin)/admin/     dashboard (V1 lite, V2 full)
  api/webhooks/      payment, whatsapp, calendar
/components/ui       shadcn primitives
/components/site     sections, cards, hero
/lib                 db, auth, payments, notify, calendar, availability, validators
/content             static JSON fallbacks, image credits
/prisma              schema and migrations
/emails              React Email templates
/tests               unit and e2e
```

### 5.3 Time handling
- Store all times in UTC. Practitioner time zone is Asia/Kolkata and configurable per practitioner.
- Display in the visitor's time zone with the zone name shown (use date-fns-tz or Temporal-compatible utilities).

### 5.4 Booking engine
1. Availability = weekly working rules minus exceptions (holidays, leave) minus existing bookings and buffers minus Google Calendar busy times.
2. When a client reaches the payment step, the slot is held for 10 minutes (`slot_holds` table with expiry).
3. A PostgreSQL exclusion constraint on practitioner and time range prevents overlapping confirmed bookings, even under concurrent requests.
4. Payment success webhook converts the hold to a confirmed booking, creates the calendar event and meeting link, and triggers notifications. Webhooks are idempotent.
5. Expired holds are released by a scheduled job.

## 6. UI and design system (light mode only)

### 6.1 Rules
- Light theme only. Set `color-scheme: light`, no dark media queries, no theme toggle.
- Calm, airy, premium. Generous whitespace, soft shapes, gentle gradients, no clutter.
- Mobile-first. Most clients will book on a phone.

### 6.2 Colour tokens
| Token | Hex | Use |
|---|---|---|
| background | #FBF8FC | Page background |
| surface | #FFFFFF | Cards, forms |
| lavender | #D9CDF0 | Highlights, selected states |
| mint | #CFEADF | Wellness accents, success tint |
| peach | #FBDCCB | Warm accents |
| rose | #F6D3DE | Soft accents, gradients |
| primary | #5E479A | Buttons, links (meets contrast on white) |
| ink | #3B3450 | Body text |
| muted | #6B6482 | Secondary text |
| border | #E6DEF2 | Dividers, input borders |
| success / warning / danger | #3F8F6B / #B7791F / #B0446A | Status messages |

Verify every text and background pair for WCAG AA (4.5:1 for body text).

### 6.3 Typography and layout
- Headings: Fraunces light, tight leading. Body: Figtree 16–18px, line height 1.65, line length under 75 characters.
- Scale: 14, 16, 18, 20, 24, 32, 40, 56, 72.
- Grid: 12 columns, max width 1160px, 24px gutters. Breakpoints: 480, 768, 1024, 1280.
- Radius: 14px inputs, 24px cards, full-round buttons. Soft layered shadows with a lavender tint.
- Motion: one calm entrance on the hero, smooth step transitions in the wizard, and respect for reduced motion.

### 6.4 Core components
Header with sticky nav and primary Book button, hero with image, service card, pricing/package card, testimonial card, step wizard, date picker and time-slot grid, FAQ accordion, gallery lightbox, blog card, course card, toast, modal and bottom sheet (mobile), form fields with inline errors, empty and loading states (skeletons), footer with contact, social and legal links, floating WhatsApp button.

### 6.5 Imagery from the web
- Sources: Unsplash, Pexels and Pixabay (free licences). Check each licence at the time of use.
- Search themes: Reiki hands-on session, massage-free healing treatment room, singing bowls, candles, crystals, herbal tea, botanical details, meditation, sunrise light, calm interiors, journaling. Prefer images of South Asian people and natural, soft light.
- Style rules: pastel or warm-neutral grade, shallow depth, no neon glowing-hands clichés, no religious symbols unless relevant, minimum 2000px wide, consistent crop ratios (16:9 hero, 4:5 cards, 1:1 gallery).
- Implementation: use `next/image` with `remotePatterns` for images.unsplash.com and images.pexels.com during development. Before launch, download chosen images to Cloudinary or S3 so the site does not depend on hotlinking.
- Always provide meaningful alt text, `sizes`, blur placeholders, and `priority` for the hero only.
- Keep a credits file at `/content/credits.json` (photographer, source URL, licence).
- Images of identifiable people need care for commercial use. Replace hero and About images with the healer's own photos before launch.

### 6.6 Accessibility
WCAG 2.2 AA: keyboard navigation, visible focus rings, labelled inputs, error summaries, 44px touch targets, semantic landmarks, skip link, reduced-motion support, and axe checks in CI.

## 7. Sitemap and pages
| Route | Purpose | Key sections | Version |
|---|---|---|---|
| / | Convert visitors | Hero with image and Book CTA, trust bar, session cards, how it works, about teaser, testimonials, packages teaser, FAQ teaser, newsletter | V1 |
| /sessions | Compare sessions | Filter by mode (in person, distance), price, duration, comparison table | V1 |
| /sessions/[slug] | Session detail | Benefits, what to expect, who it is for, price, FAQs, Book CTA | V1 |
| /about | Build trust | Story, credentials, lineage, philosophy, photo gallery | V1 |
| /book | Booking wizard | Service, date and time, details and intake, review and pay, confirmation | V1 (request), V2 (pay) |
| /courses, /courses/[slug] | Teaching | Levels, curriculum, batches, price, enrol | V1 (info), V3 (enrol) |
| /blog, /blog/[slug] | SEO and authority | Articles, categories, reading time, related posts | V1 |
| /gallery | Atmosphere | Masonry gallery with lightbox | V1 |
| /stories | Social proof | Testimonials, filters, video stories | V1 |
| /faq | Reduce doubts | Grouped accordions | V1 |
| /contact | Reach out | Form, map, WhatsApp, hours | V1 |
| /legal/* | Compliance | Privacy, terms, refund policy, health disclaimer | V1 |
| /login, /account/* | Client portal | Bookings, invoices, forms, aftercare, courses | V2–V3 |
| /shop/* | Products | Catalogue, cart, checkout | V3 |
| /admin/* | Dashboard | Requests, calendar, clients, services, payments, marketing, settings | V1 lite, V2 full |

### Booking wizard detail
1. Service: card selection with price, duration and mode.
2. Date and time: calendar plus slot grid, time zone selector, next available shortcut.
3. Details: name, phone (WhatsApp), email, reason (short), consent checkbox. Full intake form arrives in V2.
4. Review and pay: summary, policy, payment (V2). In V1 this step submits a booking request.
5. Confirmation: summary, add-to-calendar file, WhatsApp share, aftercare tips.

Progress is saved in the URL and session so a refresh does not lose data.

## 8. Functional requirements

### 8.1 Public site
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-101 | Responsive pages for every route in the sitemap | V1 | Passes visual checks at 360, 768, 1280 widths |
| FR-102 | CMS-managed blog, FAQs, testimonials, gallery, session copy | V1 | Healer edits content and the site updates within 1 minute |
| FR-103 | Contact and enquiry form with spam protection | V1 | Submission stored, emailed to healer, auto-reply sent |
| FR-104 | Floating WhatsApp button with prefilled message | V1 | Opens chat with the right text on mobile and desktop |
| FR-105 | SEO: metadata, Open Graph, sitemap.xml, robots.txt, LocalBusiness and Article schema | V1 | Rich results test passes |
| FR-106 | Language switch (English, Tamil, Hindi) | V1 | Chosen language persists, all UI strings translated |
| FR-107 | Cookie consent and analytics opt-in | V1 | No analytics before consent |

### 8.2 Booking and scheduling
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-201 | Weekly availability rules, exceptions, buffers, minimum notice, booking window | V1 | Slots reflect rules exactly |
| FR-202 | Booking request submitted and emailed to healer | V1 | Healer receives request within 30 seconds |
| FR-203 | Slot hold during payment | V2 | Hold expires after 10 minutes and releases slot |
| FR-204 | Double booking prevention at database level | V2 | Concurrent test creates only one booking |
| FR-205 | Two-way Google Calendar sync and meeting link generation | V2 | Event appears in Google Calendar with link |
| FR-206 | Reschedule and cancel by secure link with policy rules | V2 | Late cancellation fee applied per policy |
| FR-207 | Waitlist with automatic slot offers | V3 | Freed slot offered to first waitlisted client |
| FR-208 | Recurring series and group sessions with capacity | V3 | Series created in one flow, capacity enforced |

### 8.3 Payments and finance
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-301 | Razorpay checkout (UPI, cards, net banking), Stripe for international | V2 | Test payments confirm booking via webhook |
| FR-302 | GST-compliant invoices as PDF, emailed automatically | V2 | Invoice number sequence, GSTIN and tax split correct |
| FR-303 | Refunds and part payments from admin | V2 | Refund recorded and client notified |
| FR-304 | Session packages, memberships (recurring), gift cards, coupons | V3 | Credits deducted on booking, expiry honoured |
| FR-305 | Revenue, tax and payout reports with CSV export | V2–V3 | Totals reconcile with payment provider |

### 8.4 Clients and records
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-401 | Client profiles, tags, history, notes | V2 | Searchable by name, phone, email |
| FR-402 | Digital intake form and signed consent | V2 | Stored with timestamp and version |
| FR-403 | Private session notes, encrypted at rest, healer-only access | V2 | Assistant role cannot read notes |
| FR-404 | Automated aftercare message after each session | V2 | Sent within 15 minutes of session end |
| FR-405 | Data export and deletion on request | V2 | Completed within the legal timeframe |

### 8.5 Communication
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-501 | Email confirmations (V1) | V1 | Delivered and logged |
| FR-502 | WhatsApp and SMS confirmations and reminders at 24h and 2h | V2 | Template messages delivered, opt-out respected |
| FR-503 | Post-session follow-up with rebook link and review request | V2 | Link prefilled with last service |
| FR-504 | Bulk campaigns and automated flows (welcome, win-back after 60 days) | V3 | Segment targeting works, unsubscribe honoured |
| FR-505 | Notification log with delivery status | V2 | Visible per client |

### 8.6 Courses, shop, portal
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-601 | Course catalogue with batches, seats, video lessons, quizzes, certificates with verification link | V3 | Certificate issued on completion |
| FR-602 | Shop with stock, shipping, digital downloads | V3 | Order lifecycle works end to end |
| FR-603 | Client portal for bookings, invoices, forms, courses, journal | V2–V3 | Client self-serves reschedule and invoices |
| FR-604 | PWA with push notifications | V3 | Installable, reminder pushes delivered |

### 8.7 Admin
| ID | Requirement | Ver | Acceptance |
|---|---|---|---|
| FR-701 | Password-protected request list with confirm and decline actions | V1 | Client emailed on decision |
| FR-702 | Today view, calendar (day, week, month), drag to reschedule | V2 | Changes sync to clients and Google Calendar |
| FR-703 | Roles: owner, assistant, practitioner | V2 | Permissions enforced server-side |
| FR-704 | Analytics: revenue, repeat rate, no-shows, top services, traffic sources | V2–V3 | Matches raw data |
| FR-705 | Multi-practitioner and location management with commissions | V4 | Second practitioner onboarded via UI only |

## 9. Data model (core entities)
| Entity | Key fields |
|---|---|
| users | id, name, email, phone, role, locale, timezone |
| practitioners | id, user_id, bio, timezone, commission_rate |
| services | id, slug, name, duration, price_inr, price_usd, mode, buffer_before, buffer_after, active |
| availability_rules / exceptions | practitioner_id, weekday, start, end, date, reason |
| slot_holds | id, practitioner_id, range, expires_at |
| bookings | id, client_id, service_id, practitioner_id, time_range, status, mode, meeting_url, source |
| payments / invoices / refunds | id, booking_id, provider, amount, currency, status, gst fields, invoice_no |
| packages / package_purchases | credits, validity, remaining |
| memberships / gift_cards / coupons | rules, balances, expiry |
| intake_forms / consents | version, answers, signed_at, ip |
| session_notes | booking_id, body_encrypted, created_by |
| notifications | channel, template, status, provider_id |
| courses / batches / lessons / enrollments / certificates | seats, progress, certificate_no |
| products / orders / order_items | stock, shipping, status |
| waitlist | service_id, client_id, preferred window |
| audit_log | actor, action, entity, timestamp |

Key constraints: exclusion constraint on bookings(practitioner_id, time_range) for confirmed status; unique invoice numbers; foreign keys everywhere; soft delete for clients.

## 10. API surface
| Endpoint or action | Method | Purpose |
|---|---|---|
| /api/availability | GET | Slots for service, date range, time zone |
| createBookingRequest (action) | POST | V1 request submission |
| createBooking, holdSlot (actions) | POST | V2 booking flow |
| /api/webhooks/razorpay, /stripe | POST | Verify signature, confirm payments |
| /api/webhooks/whatsapp | POST | Delivery status, inbound messages |
| /api/webhooks/sanity | POST | Revalidate content pages |
| /api/calendar/callback | GET | Google OAuth callback |
| submitEnquiry (action) | POST | Contact form |
| Admin actions | POST | Confirm, decline, reschedule, refund, create client |

All mutations validate with Zod, check authorisation server-side and write to the audit log.

## 11. Non-functional requirements
- Performance: LCP under 2.5 s, CLS under 0.1, INP under 200 ms, JS budget under 170 KB gzip on public pages.
- Reliability: webhook retries with idempotency, daily database backups with 14-day retention, tested restore.
- Scalability: stateless app, connection pooling, indexed queries, background jobs for slow work.
- Compatibility: last two versions of Chrome, Safari, Edge, Firefox, Android Chrome, iOS Safari.
- Accessibility: WCAG 2.2 AA.

## 12. Security and privacy
- HTTPS only, secure headers and CSP, CSRF protection on actions, rate limits on forms and login.
- Session notes and intake answers encrypted at the field level, restricted by role, never in logs.
- Secrets in environment variables, rotated, never client-side. Payment card data never touches the server.
- Compliance: India's DPDP Act (consent, purpose, retention, deletion), GDPR for EU clients, clear refund and cancellation policy.
- Health disclaimer: Reiki is complementary and not a substitute for medical care. Shown on booking and in emails.
- Audit log for admin actions. Two-factor login for owner account.

## 13. Analytics and SEO
- Events: view_session, start_booking, select_slot, submit_request, payment_success, newsletter_signup, course_enrol.
- Funnels in PostHog, traffic in GA4, Search Console and Google Business Profile setup.
- Content plan: 2 articles per month on stress, sleep, chakra basics, what to expect, aftercare. Local SEO pages for Chennai and nearby areas.

## 14. Testing and release process
- Branching: trunk-based with pull requests, preview deployment per PR.
- CI: lint, type-check, unit tests, build, Playwright smoke tests, axe accessibility, Lighthouse CI budget.
- E2E must cover: booking request, availability edge cases, payment webhook retry, reschedule, cancellation, admin confirm.
- Environments: local, preview, staging, production with separate databases and keys.
- Release: staging sign-off by the healer, then production, with instant rollback.

## 15. V1 delivery plan (5 weeks)
| Week | Deliverables |
|---|---|
| 1 | Repo, CI, environments, design tokens, shadcn setup, layout, header, footer, CMS schema, image shortlist and credits |
| 2 | Home, sessions list and detail, about, stories, FAQ with real content |
| 3 | Booking wizard UI, availability engine, request storage, email notifications, admin-lite login and request list |
| 4 | Blog, gallery, courses info, contact, legal pages, language switch, SEO, analytics with consent |
| 5 | Accessibility and performance pass, cross-device QA, content load, domain, launch, handover video |

Team: 1 full-stack developer, 1 part-time UI designer, 1 QA (part-time), the healer as content owner.

## 16. Risks, assumptions and open questions

### Risks
| Risk | Mitigation |
|---|---|
| WhatsApp template approval delays | Apply in V1, use email until approved |
| Razorpay or Stripe KYC delays | Start onboarding in week 1 |
| Double booking | Database exclusion constraint plus concurrency tests |
| Stock image licensing | Keep credits file, replace key images with own photos |
| Sensitive health data | Minimal collection, field encryption, strict roles |
| Scope creep | Version gates and written change requests |

### Open questions
1. Final brand name, logo and domain?
2. Services, durations and prices (INR and USD)?
3. Is the healer GST registered, and what are the invoice details?
4. In-person location address and travel policy?
5. Languages required at launch?
6. Solo practice or will other practitioners join soon?
7. Will courses be live, recorded or both?
8. Existing client list to import?

## Appendix A. Environment variables
`DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `RESEND_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`, `MSG91_AUTH_KEY`, `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`, `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_WEBHOOK_SECRET`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `INNGEST_EVENT_KEY`, `SENTRY_DSN`, `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_GA_ID`, `FIELD_ENCRYPTION_KEY`.

## Appendix B. Definition of done
A feature is done when it meets its acceptance criteria, is responsive and accessible, has tests, passes CI, is reviewed, is documented, tracks its analytics events and has been approved on staging.
