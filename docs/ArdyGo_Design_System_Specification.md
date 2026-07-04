# ArdyGo Website — Visual Design Specification (v1)

> **Audience:** AI coding agent / Frontend developer
>
> Objective: Recreate a premium Apple-inspired storytelling website. This document specifies **visual design**, **layout**, **spacing**, **typography**, **component sizing**, **motion**, and **responsive behavior**. Do **not** redesign or improvise.

---

# Global Design Language

## Design Keywords

- Premium
- Minimal
- Calm
- Spacious
- Editorial
- Apple-inspired
- Soft depth
- Human

Avoid:
- Dashboard feel
- Startup SaaS look
- Bright gradients everywhere
- Heavy shadows
- Dense layouts

---

# Canvas

Background:
- #FFFFFF

Max content width:
- 1440px

Section content width:
- 1280px

Outer horizontal padding:
- Desktop: 72px
- Tablet: 48px
- Mobile: 24px

Vertical spacing between sections:
- 160px desktop
- 120px tablet
- 96px mobile

---

# Typography

Primary font:
- SF Pro Display
Fallback:
- Inter

Body:
- SF Pro Text / Inter

Headings:
Weight: 700

Body:
Weight: 400–500

Button:
600

Letter spacing:
Default Apple-like.

Never use all caps except tiny labels.

---

# Type Scale

Eyebrow:
14px
600
Letter spacing 0.04em

Section title:
64px
700
Line height 1.02

Large Hero:
76–88px

Card title:
34px

Card subtitle:
18px

Body:
17px

Caption:
14px

---

# Colors

Primary:
#6D4AFF

Text:
#111111

Secondary text:
#6B7280

Border:
#ECECEC

Card:
#FFFFFF

Section background:
#F7F7FA (only when needed)

---

# Card System

Radius:
36px

Border:
1px solid #ECECEC

Shadow:
Very soft only.

Padding:
40px

Gap:
24px

---

# Hero Section

Height:
100vh minimum.

Layout:
Center aligned.

Order:
1 Logo
2 Badge
3 Headline
4 Description
5 Phone

Logo:
Top center.
32px height.

Badge:
Pill.
Height 36px.

Headline:
Three lines.

Ardy.
Remembers.
Follows through.

88px.

Only "Remembers." in purple.

Description width:
560px.

Phone:
Bottom centered.
Only top 45% visible.
Scale approx 720px tall.
No full phone.

---

# Section 2 — Before Ardy

Heading:
Left aligned.

"What people do today."

64px.

Cards:
Horizontal scroll.

Visible:
1.2 cards desktop.

Card size:
Width: 640px
Height: 520px

Each card layout:

Top:
Large title.

Below:
One sentence.

Bottom:
Large visual occupying ~65% height.

Card 1:
WhatsApp self chat mockup.

Card 2:
Messy sticky notes.

Card 3:
Busy calendar.

Card 4:
Digital task list.

Card 5:
Floating productivity apps.

Images should explain the idea without extra text.

---

# Section 3 — Meet Ardy

Large cinematic reveal.

White background.

Top spacing:
120px.

Eyebrow:
Meet Ardy

Headline:
Not another reminder.
Someone who follows through.

72px.

Description:
Max width 560px.

Ardy Illustration:
Centered.
Height about 720px.
Occupies visual focus.

Floating elements:
3–4 tiny UI cards around Ardy only.

No feature list.

---

# Section 4 — Adaptive Follow-up

Sticky section.

Height:
140vh.

Layout:
40% left
60% right

Left:
Vertical numbered steps.

Right:
Phone mockup changes on scroll.

Phone:
560px height.

Transition:
Fade + slight scale.

---

# Section 5 — Voice First

Layout:
Left text.
Right phone.

Phone animation:
Widget
→ Mic
→ Waveform
→ Parsed task
→ Created task

Large waveform.

Minimal text.

---

# Section 6 — Small Promises Matter

Centered editorial layout.

Headline:
72px.

Below:
Floating promise cards.

Cards:
220x140px.

Layered.

Soft rotation:
±3°.

---

# Section 7 — Built Around Real Frustrations

Heading left.

Horizontal cards.

Card:
560x420px.

Statistic:
56px.

Quote:
20px.

Large illustration occupying bottom half.

---

# Section 8 — A Task App Should...

Editorial grid.

2 rows.

6 cards.

Card:
360x300px.

One statement only.

Minimal icon.

Lots of whitespace.

---

# Section 9 — Every Feature Solves a Real Problem

Apple Highlights style.

Horizontal scroll.

Card:
640x520px.

Each card:
Large headline.
Small subtitle.
One hero illustration.

No more than 20 words.

---

# Section 10 — CTA

Centered.

Large Ardy.

Headline:
72px.

Primary button:
56px height.

Footer note:
"I hope you do the thing you said mattered."

---

# Motion

Duration:
500–800ms.

Easing:
easeOutCubic.

Scroll:
Fade.
Translate Y 30px.
Scale 0.97→1.

Horizontal cards:
Snap scrolling.

Never use flashy animations.

---

# Responsive

Tablet:
2-line headings.
Reduce cards to 520px.

Mobile:
Single column.
Cards full width.
Phone width 90vw.
Heading 48px.

---

# Non-negotiables

- Every section communicates ONE idea.
- Every card communicates ONE problem or ONE solution.
- Large whitespace.
- Premium proportions over dense content.
- Never add extra UI elements.
- Follow Apple spacing rhythm.
