# ArdyGo Website Content — Revised Draft (v2)

> Compare this side by side with `ArdyGo_Website_Design_Specification.md`.
> Same 10-section structure, same Apple-style visual system. What changed: copy is now
> (a) grounded in your actual survey data instead of assumed pain points, and
> (b) rebalanced so the "hard to ignore" mechanism is visible without leaning on the
> weakest-testing lever (friend/family notification).
>
> Source data: `Ardar_Research_Survey___Responses.xlsx`, n=49 (early signal, not a market study — see note in Section 7).

---

## 1. Hero

**Eyebrow (pill):** Not another reminder app

**Headline (88px, "Remembers." in purple):**
> You know what to do.
> You just **don't do it.**

**Subhead (max 560px):**
> Ardy remembers what you actually said you'd do — and doesn't let it quietly disappear the way every reminder has before.

**Primary CTA:** Meet Ardy
**Secondary CTA:** Join early access

*Why this version:* keeps your strongest line untouched. Subhead now names the mechanism ("doesn't let it quietly disappear") instead of only promising companionship — this is the thing your #1 survey frustration (23/49: "too easy to ignore reminders") is actually asking for.

---

## 2. Before Ardy

**Heading:** What you're already doing instead of a task app.

Cards, reordered by what your own respondents actually said (highest first):

1. **WhatsApp messages to yourself** — 25/49 do this. Visual: self-chat thread, messages piling up unanswered.
2. **Sticky notes, paper, the edge of a notebook** — 22/49. Visual: a desk corner buried in notes.
3. **"I just remember it mentally"** — 14/49, tied with Google Tasks. Visual: a thought bubble that fades out.
4. **A calendar that's already too full to notice one more thing** — 15/49 use a calendar app for this.
5. **Three or four apps, none of them finished the job** — 7/49 Notion, 7/49 Todoist, 6/49 Microsoft To Do. Visual: app icons scattered, none highlighted.

*Why this version:* your original card list (busy calendar, digital task lists, too many productivity apps) was directionally right but not ordered or worded from real answers. This version uses the actual top responses, which makes the "that's exactly me" moment land harder because it's literally what people told you.

---

## 3. Meet Ardy

**Eyebrow:** Meet Ardy

**Headline (72px):**
> Not another reminder.
> Someone who stays.

**Description (max 560px):**
> Ardy isn't here to organize your list. Ardy is here for the one thing every app you've tried has failed at: staying with a task after the first reminder gets ignored.

*Why this version:* "Someone who follows through" (original) is a little ambiguous about who's doing the following through — you, or Ardy? Your non-negotiable is that the human does the task. "Someone who stays" keeps the warmth but is unambiguous about Ardy's role: presence, not completion.

---

## 4. Reminders That Don't Let Go
*(rename from "Thoughtful Follow-up" — same sticky/scroll mechanic, sharper name)*

**Left — numbered steps, rewritten to show escalation honestly but gently:**

1. Ardy reminds you, once, in a normal voice.
2. You're busy. Ardy notices and waits — but not as long next time.
3. Still nothing? Ardy comes back sooner, not later.
4. You do the thing. Ardy stops immediately. No lecture, no guilt.

**Right — phone mockup scenes:** Busy → Ignored → Comes back sooner → Right moment → Completed, done in one tap.

*Why this version:* This is where your original essence doc's real differentiator ("waits shorter, not longer") needs to actually show up on the site — right now the spec's language ("adaptive," "thoughtful") is soft enough that a visitor could mistake this for any other reminder app. "Comes back sooner, not later" is the one sentence that makes people go "wait, that's different." It's directly backed by your top frustration data point, and it doesn't require the friend-notification feature (which tested weakest) to land.

---

## 5. Voice First

Unchanged structurally — this section already tests well conceptually and isn't where your data disagreement lives.

**Headline:** Just say it. Ardy takes it from there.

**Flow:** Widget → Speak → Ardy parses task + timing → Confirms → Task created.

Sample line (from your own master plan, keep it — it's good):
> "Got it. Presentation tomorrow evening. But 'evening' can be suspiciously flexible. Should I check in at 7?"

---

## 6. Small Promises Matter

**Headline (72px):**
> The tasks that don't matter to anyone else.
> Matter to you.

**Promise cards:** Call Mom · Drink Water · Reply to that message · Finish the assignment

*Why this version:* your survey's top motivator wasn't a reward or accountability partner — it was **"seeing my own progress" (26/49)** and **"my own personal goals" (22/49)**. This section should feel like it's about the visitor's own standards for themselves, not an external one. Small copy change, same visual system.

---

## 7. Built Around Real Frustrations

**Heading (left-aligned):** What people actually told us.

Cards with real numbers, honestly framed:

- **"Too easy to ignore reminders"** — the #1 answer, by a wide margin.
- **"Doesn't motivate me to actually start"** — the second most common complaint.
- **"Doesn't hold me accountable in any real way"** — close behind.

Small caption under the section (don't skip this):
> Based on early conversations with people who use task apps every day. Small sample, real answers — not a market-wide study.

*Why this matters:* your design spec says "never mention total survey count." With 49 responses, I'd push back on that specific instruction — hiding the number reads worse than stating it plainly as "early research" if anyone asks. You don't need to headline "n=49" in giant text, but a quiet, honest caption protects your credibility with investors and early adopters far more than silence would if someone digs and finds a small sample being presented as if it were bigger.

---

## 8. A Task App Should...

Rewritten so each belief maps to something Ardy actually does, not a generic aspiration:

- **Notice when you're avoiding something** — not just log that a task exists.
- **Come back sooner when you go quiet** — not wait patiently forever.
- **Let you stop it instantly the moment you're done** — no friction, no "are you sure."
- **Care about your own goals, not engagement metrics** — most people said their own goals motivate them more than any app feature.
- **Never guilt you** — persistence isn't punishment.
- **Grow with you, not for you** — Ardy learns your patterns; it doesn't do the task.

Ends with: **That's why we built Ardy.**

*Why this version:* the original list ("Understand you," "Know when to wait," "Help you start," "Remember promises," "Celebrate progress," "Grow with you") could describe almost any AI productivity app on the market right now. This version keeps the same six-card shape but ties each line back to something specific — mostly the persistence mechanism — so it stops being interchangeable with a competitor's copy.

---

## 9. Every Feature Solves a Real Problem

Same Apple Highlights layout, features reordered and one renamed:

1. **Just Talk** — say it, Ardy captures task + timing.
2. **Won't Let It Slide** *(renamed from "Adaptive Follow-up")* — comes back sooner the longer you avoid it. This is the headline feature — put it first or second, not buried.
3. **Promise Memory** — remembers what you said you'd do, not just what's on a list.
4. **Smart First Step** — breaks the intimidating task into a five-minute start.
5. **Learns Your Routine** — adapts timing to when you actually respond.
6. **Momentum** — shows your own progress back to you.
7. **A Friend, If You Want One** *(renamed from implied "Accountability partner," moved last, framed as opt-in)* — choose someone to be looped in, only if you want that layer. Not the default, not the headline — your data shows this is the feature fewest people actually want, so it shouldn't be positioned as core.
8. **Privacy** — your data, your control.

*Why this version:* your original list had no explicit "won't let it slide" feature at all — the actual differentiator was implicit in "Adaptive Follow-up," which reads as neutral, not sharp. Meanwhile the friend-notification concept (central to the original Ardar essence doc) tested as your least-wanted feature (8/49) — so it's demoted to an optional extra rather than a flagship idea.

---

## 10. Final CTA

Unchanged — this section already works.

**Headline:** Ready to finish what you start?

**Footer:** I hope you do the thing you said mattered.

---

## Summary of what actually changed vs. your current draft

| Section | Change | Why |
|---|---|---|
| Hero | Subhead names the mechanism | Backed by #1 survey frustration |
| Before Ardy | Cards reordered/reworded from real answers | Was assumed, now is measured |
| Meet Ardy | "Someone who stays" replaces "follows through" | Removes ambiguity about who does the task |
| Follow-up | Steps explicitly say "sooner, not later" | This is your actual differentiator — it was invisible before |
| Small Promises | Framed around self-set goals | Top motivator in your data is intrinsic, not social |
| Frustrations | Added honest sample-size caption | Protects credibility, contradicts a risky spec instruction |
| Beliefs | Each line tied to a real mechanism | Was generic enough to be any competitor's copy |
| Features | "Won't Let It Slide" promoted, friend-notify demoted | Aligns feature prominence with what people actually want |
