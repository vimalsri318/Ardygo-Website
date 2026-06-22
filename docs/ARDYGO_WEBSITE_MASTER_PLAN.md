# Ardygo Website Master Plan

## Document status

- Product: Ardygo website and interactive product introduction
- Product type: Character-driven AI accountability companion experience
- Primary outcome: Early-access signup
- Status: Foundation planning approved; visual design will be supplied separately

## 1. Product vision

Ardygo is an AI Accountability Companion. It does not merely store tasks. Ardygo remembers commitments, learns behavioral patterns, nudges users intelligently, and evolves alongside them through Ardy, a companion character.

The website is the first experience of Ardygo. Its journey is:

```text
Meet Ardy
-> Understand Ardy
-> Experience Ardy
-> Trust Ardy
-> Join early access
```

The website is not a conventional SaaS landing page and should not primarily say “download our app.” Every section should feel like Ardy is talking to the visitor, demonstrating the product, and gradually earning trust.

## 2. Goals

### Primary goal

Collect qualified early-access signups.

### Secondary goals

- Explain Ardygo clearly within the first screen.
- Introduce Ardy as a companion, not a decorative mascot.
- Demonstrate voice-based commitment capture.
- Demonstrate the accountability follow-up loop.
- Show how behavioral learning changes Ardy's support.
- Build enough trust for a visitor to share an email address.
- Present a credible product vision to investors and early adopters.

## 3. Audience

### Primary audience

People aged approximately 18–35 who procrastinate, create tasks they do not complete, or already use tools such as Todoist, Notion, TickTick, or Apple Reminders without receiving enough help with follow-through.

### Secondary audience

- Students
- Freelancers
- Founders
- Developers
- Remote workers
- ADHD-friendly productivity users

### Core audience insight

The target user usually does not lack a place to store tasks. They lack timely intervention, emotional momentum, awareness of their personal patterns, and supportive accountability.

## 4. Product positioning

### Core promise

> Ardygo doesn’t just remember what you need to do. Ardy remembers what you said you would do—and helps you follow through.

| Traditional task apps | Ardygo |
|---|---|
| Store tasks | Remembers commitments |
| Send fixed reminders | Chooses useful moments |
| Wait for user input | Follows up proactively |
| Show generic statistics | Learns behavioral patterns |
| Feel like software | Feels like a companion |
| Treat completion as a transaction | Makes progress part of a relationship |

## 5. MVP experience

### 5.1 Intro animation

A short purple-screen sequence introduces Ardy:

```text
Dark purple field
-> Flame glow
-> Eyes open
-> Small reaction
-> Smile
-> Ardy enters
```

Requirements:

- Target duration: 1.8–2.5 seconds.
- Play once per browser session.
- Include a skip action.
- Respect `prefers-reduced-motion`.
- Do not block the initial page from loading.
- Preserve meaning when animations are disabled.

### 5.2 Hero

Headline:

> You know what to do.  
> You just don’t do it.

Supporting message:

> Ardy remembers your commitments, learns when you work best, and checks in until “I should” becomes “I did.”

Primary CTA: `Meet Ardy`  
Secondary CTA: `Join early access`

### 5.3 Voice demonstration

The visitor can select a sample commitment, type one, or optionally use a microphone. Ardy extracts the task, timing, and intent and asks for confirmation.

```text
Visitor: “Remind me to finish the presentation tomorrow evening.”

Ardy: “Got it. Presentation tomorrow evening. But ‘evening’ can be
suspiciously flexible. Should I check in at 7?”
```

MVP rules:

- The scripted and typed paths must always work.
- Microphone access requires an explicit user action.
- The demo must recover gracefully when permission is denied.
- Audio is not stored or uploaded in the MVP.
- Raw transcripts are not sent to analytics.

### 5.4 Accountability demonstration

```text
Task captured
-> Reminder delivered
-> User delays
-> Ardy follows up
-> User completes task
-> Ardy celebrates
```

Ardy may be witty and persistent but must never be insulting, guilt-heavy, deceptive, or manipulative.

### 5.5 Learn your pattern

Example insights:

```text
Strongest hours: 8:00–10:00 AM
Most postponed: Late-night personal tasks
What helps you start: A five-minute first step
```

Every insight should explain how Ardy will adapt future support. Avoid presenting analytics that do not lead to action.

### 5.6 Ardy growth

```text
New companion
-> Familiar companion
-> Confident accountability partner
```

Growth represents commitments kept, patterns learned, trust developed, and consistency maintained. Ardy must not appear harmed or emotionally dependent when the user misses a task.

### 5.7 Future You

| Without Ardy | With Ardy |
|---|---|
| Tasks disappear into lists | Commitments receive follow-up |
| Reminders arrive at poor times | Timing adapts to behavior |
| Missed tasks create guilt | Missed tasks create a recovery step |
| Productivity feels lonely | Progress feels accompanied |

### 5.8 Waitlist

Required field:

- Email

Optional fields:

- Name
- What is something you are trying to accomplish?

The form also records attribution and consent where required. Suggested success message:

> You’re in. I’ll remember. — Ardy

## 6. Pages

- `/` — complete interactive introduction
- `/about` — mission, principles, and team story
- `/early-access` — focused signup and expectations
- `/privacy` — accurate data and consent explanation
- `/blog` — product thinking and educational content; do not launch empty

Initial content themes include accountability without guilt, why reminders stop working, AI companion memory, procrastination, and ADHD-friendly support.

## 7. Technology stack

### Core

| Area | Technology | Use |
|---|---|---|
| Framework | Next.js 15 App Router | Full-stack site, routing, SEO, server rendering |
| UI runtime | React 19 | Component model and interactive islands |
| Language | TypeScript | Type-safe application code |
| Styling | Tailwind CSS | Design tokens, responsive styling, rapid iteration |
| Package manager | pnpm | Fast and deterministic dependency management |
| Code quality | ESLint and Prettier | Static analysis and formatting |

Use the latest patched release within Next.js 15 unless the project explicitly approves a later major version.

### Frontend and interaction

| Technology | Use |
|---|---|
| Motion for React | Intro, section, and state transitions |
| React Hook Form | Waitlist form state |
| Zod | Shared browser/server validation |
| Lucide React | Utility icons |
| `next/image` | Optimized images |
| `next/font` | Optimized font delivery |
| MDX | Initial blog content without a CMS |

Use SVG and Motion for simple Ardy states. Use Rive only if the supplied character design requires an interactive animation state machine.

### Voice demo

| Technology | Use |
|---|---|
| Web Speech API | Optional browser speech recognition |
| MediaDevices API | Permission-aware microphone access |
| Typed/scripted fallback | Universal demo completion |
| Feature detection | Select the supported experience |

Real server-side transcription and AI conversation are deliberately deferred.

### Backend

| Technology | Use |
|---|---|
| Next.js Route Handlers | Waitlist and health endpoints |
| Zod | Request validation |
| Supabase server client | Protected database operations |
| Upstash Redis | Rate limiting if abuse warrants it |
| Cloudflare Turnstile | Bot mitigation if abuse warrants it |

Initial endpoints:

```text
POST /api/waitlist
GET  /api/health
```

A separate Express, NestJS, or Python service is unnecessary for the website MVP.

### Database and authentication

Use Supabase PostgreSQL for waitlist records, consent evidence, attribution, and future product data. Authentication is not required for the waitlist. When product accounts arrive, use Supabase Auth with email OTP/magic link and optional Google/Apple OAuth.

Initial tables:

```text
waitlist_users
consent_records
```

Future product tables:

```text
profiles
tasks
commitments
reminders
task_events
behavior_insights
ardy_progress
```

Enable Row Level Security on every exposed table. Never expose service-role credentials to the browser.

### Analytics

Use PostHog for funnels, custom events, source attribution, feature flags, experiments, and privacy-configured session replay. Vercel Web Analytics may provide a lightweight secondary traffic overview. Google Search Console covers search visibility.

Core events:

```text
intro_started
intro_completed
intro_skipped
hero_demo_clicked
hero_waitlist_clicked
voice_demo_started
microphone_permission_requested
microphone_permission_denied
voice_demo_task_captured
voice_demo_completed
accountability_demo_started
accountability_demo_completed
pattern_section_viewed
ardy_growth_viewed
future_you_interacted
waitlist_form_viewed
waitlist_form_started
waitlist_submitted
waitlist_submission_failed
scroll_25
scroll_50
scroll_75
scroll_100
```

Do not send email addresses, names, goals, raw transcripts, or recordings to PostHog.

### Email

Use Resend and React Email for waitlist confirmation, early-access invitations, and announcements. Email delivery failure must not incorrectly turn a successful database signup into a failed signup.

### Security and privacy

- Supabase Row Level Security
- Server-only privileged credentials
- Zod validation and input-length limits
- Email normalization and idempotent duplicate handling
- Honeypot and rate limiting
- Turnstile only when necessary
- Content Security Policy
- Strict Transport Security
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`, including microphone restrictions
- Environment-variable validation
- Dependabot and GitHub secret scanning
- Consent-controlled analytics where legally required
- No sensitive form payloads in application logs

### Testing

| Layer | Technology | Coverage |
|---|---|---|
| Unit | Vitest | Validation, attribution, analytics helpers, state logic |
| Component | React Testing Library | Forms and interactive states |
| API mocking | MSW | Predictable integration tests |
| End-to-end | Playwright | Complete visitor journeys |
| Accessibility | axe-core and Playwright | Automated WCAG checks |
| Performance | Lighthouse | Accessibility and Core Web Vitals |
| Visual | Playwright screenshots | Responsive regression checks |

Critical journeys include demo completion without microphone access, microphone-denial recovery, successful and duplicate waitlist submission, consent behavior, reduced motion, mobile navigation, and keyboard navigation.

### Monitoring

| Technology | Use |
|---|---|
| Sentry | Browser and server error tracking |
| Vercel logs | Deployment and Route Handler diagnostics |
| Vercel Speed Insights | Real-user performance |
| Supabase logs | Database diagnostics |
| Better Stack, optional | Uptime checks |

### Deployment and CI/CD

Use GitHub for source control, GitHub Actions for verification, Vercel for preview and production deployments, and Supabase migrations for database changes.

```text
Feature branch
-> Pull request
-> lint + typecheck + tests + build
-> Vercel preview
-> review
-> merge
-> production deployment
```

Maintain separate local/development, preview, and production configuration. Preview deployments must not use the production database.

## 8. Architecture

```text
Browser
|
|-- Next.js App Router
|   |-- Server-rendered pages
|   |-- Interactive client components
|   `-- Route Handlers
|
|-- Supabase PostgreSQL
|   `-- Waitlist and consent data
|
|-- PostHog
|   `-- Anonymous product analytics
|
|-- Resend
|   `-- Transactional email
|
`-- Vercel
    |-- Hosting and CDN
    |-- Preview deployments
    `-- Runtime configuration
```

Proposed application structure:

```text
src/
|-- app/
|   |-- about/
|   |-- api/
|   |   |-- health/
|   |   `-- waitlist/
|   |-- blog/
|   |-- early-access/
|   |-- privacy/
|   |-- layout.tsx
|   `-- page.tsx
|-- components/
|   |-- analytics/
|   |-- ardy/
|   |-- demo/
|   |-- sections/
|   |-- ui/
|   `-- waitlist/
|-- config/
|-- lib/
|   |-- analytics/
|   |-- source-attribution/
|   |-- supabase/
|   `-- validation/
`-- types/

public/
|-- ardy/
|-- fonts/
`-- illustrations/

supabase/
`-- migrations/
```

Pages and layouts remain Server Components by default. Browser APIs, animation state, forms, and analytics live in narrowly scoped Client Components.

## 9. Database baseline

```sql
create table public.waitlist_users (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text,
  goal text,
  source text not null default 'direct',
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'waiting',
  marketing_consent boolean not null default false,
  consent_timestamp timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index waitlist_email_unique
on public.waitlist_users (lower(email));

alter table public.waitlist_users enable row level security;
```

Website behavior events remain in PostHog during the MVP. Future authenticated product events such as task creation, completion, reminder opening, and reminder ignoring belong in dedicated application tables rather than the waitlist schema.

## 10. Waitlist flow

```text
Form submit
-> browser validation
-> POST /api/waitlist
-> server validation
-> anti-abuse checks
-> normalize email
-> Supabase insert
-> safe duplicate handling
-> analytics event
-> success response
```

A duplicate email receives a friendly success response without disclosing private account state.

## 11. Design principles

The interface should feel warm, slightly magical, calm, conversational, intelligent, and playful without becoming childish.

Ardy must always perform a role when visible:

- Speaking
- Listening
- Reacting
- Explaining
- Remembering
- Celebrating

Suggested reusable states:

```text
idle
listening
thinking
speaking
concerned
celebrating
sleeping
confident
```

The supplied designs will determine final layout, typography, color tokens, assets, and animation treatment. The foundation must remain visually neutral until those designs are integrated.

## 12. Performance and accessibility targets

- Lighthouse performance: 90+
- Lighthouse accessibility: 95+
- Largest Contentful Paint: under 2.5 seconds
- Cumulative Layout Shift: under 0.1
- Complete keyboard support
- Visible focus indicators
- WCAG AA color contrast
- Reduced-motion alternatives
- Text equivalents for voice interaction
- Functional demo on current mobile Safari and Chrome

Avoid scroll-jacking, unnecessary client components, large autoplay media, and animation of layout-triggering properties.

## 13. Delivery plan

### Phase 1 — Foundation

- Scaffold Next.js and TypeScript.
- Establish directories and boundaries.
- Configure linting, formatting, tests, and environment examples.
- Add route placeholders and health endpoint.
- Establish graphify output for future architecture queries.

### Phase 2 — Design system integration

- Import supplied design assets.
- Define typography, colors, spacing, radii, shadows, and motion tokens.
- Build reusable UI primitives.
- Confirm responsive behavior and Ardy animation approach.

### Phase 3 — Core experience

- Intro and hero.
- Voice demo.
- Accountability timeline.
- Pattern learning.
- Ardy growth.
- Future You.
- Waitlist UI.

### Phase 4 — Services

- Supabase migration and waitlist Route Handler.
- Source attribution.
- PostHog event schema.
- Resend confirmation.
- Consent and abuse protections.

### Phase 5 — Quality and launch

- Unit, component, end-to-end, accessibility, and visual tests.
- Performance optimization.
- SEO metadata and social images.
- Production analytics verification.
- Privacy and security review.

## 14. Launch acceptance criteria

- The proposition is understandable within ten seconds.
- The demo works without microphone permission.
- Microphone access requires explicit action.
- Every core journey works on mobile and by keyboard.
- Waitlist records are stored exactly once.
- Failures provide a recoverable state.
- Production analytics events are verified.
- No personal information leaks into analytics.
- Reduced-motion users receive a complete experience.
- Privacy copy accurately describes collection and processing.
- The homepage remains coherent without animation.
- Ardy remains supportive in every dialogue state.

## 15. Decisions to lock before page design implementation

1. Final Ardy artwork and available states.
2. Ardy’s personality rules and prohibited language.
3. Rive versus SVG/Motion animation implementation.
4. Real browser speech recognition versus typed/scripted-only launch.
5. Waitlist confirmation email behavior.
6. Launch geography and consent requirements.
7. Blog launch content.
8. Early-access promise, timing, platform, and eligibility.

The highest-risk dependency is the character system. If Ardy feels coherent and alive, the website works. If Ardy feels like a mascot placed beside generic feature cards, the product differentiation disappears.
