---
name: motion-design
description: >-
  Motion design principles: emotional intent, timing, easing,
  choreography and personality for UI animation, video scenes, kinetic
  typography and Shorts/Reels. Use when deciding what should move,
  how fast, with what curve, or reviewing animation that feels wrong.
license: MIT
---

# Motion Design

> Adapted in original wording for alix (Dec 14, 2026) from
> `LottieFiles/motion-design-skill` — `motion-design`
> (https://github.com/LottieFiles/motion-design-skill, ~4.5k stars at
> review). License: MIT, © LottieFiles.
> Markdown-only adaptation: no scripts, hooks, servers, MCP services
> or paid APIs; the upstream Creator MCP upsell is removed. Pair with
> `remotion-best-practices` for implementation.

## Decide in this order

1. **Should it move at all?** Motion must explain, direct attention,
   or give feedback. Decoration that delays reading gets cut.
2. **Emotional intent:** one word (calm, urgent, playful, premium).
   Every timing choice serves that word.
3. **Personality band** (pick one per project, stay consistent):
   - Playful: longer, bouncy overshoot, staggered pops.
   - Premium: slow, smooth, small distances, no bounce.
   - Corporate/clear: medium, direct, minimal overshoot.
   - Energetic: fast, snappy, larger travel, quick cuts.
4. **Timing + easing, then implementation** (CSS/WAAPI first, library
   only when needed; ffmpeg/HyperFrames for video).

## Timing rules of thumb

- UI micro-interactions: 150–300ms. Scene/element entrances in
  video: 300–600ms. Anything over ~1s must be the point of the scene.
- Ease-out for entrances (fast start, gentle land), ease-in for
  exits, ease-in-out for moves between two on-screen states.
  Linear only for continuous loops (spinner, marquee, progress).
- Never animate from scale 0 — start ~0.9–0.95 + fade, so it grows
  into place instead of popping from nothing.
- Stagger groups by 30–80ms per item; overlap choreography so the
  next element starts before the previous fully settles.
- Exits are faster and quieter than entrances.

## Choreography

- One hero movement per moment; everything else supports or stays
  still. Camera/framing change every 2–5s in video keeps energy
  (PageCraft Lab: 3–5s long, 2–4s Shorts) — but the subject's motion
  and the camera's motion shouldn't fight.
- Anticipation → action → settle: a tiny wind-up or overshoot makes
  motion feel physical (Disney principles, adapted: squash/stretch
  sparingly in UI, follow-through on exits, staging = one clear
  focal point).
- Kinetic typography: words land on the spoken beat (whisper timing),
  1–3 words per caption burst, pop/scale on the keyword only —
  animating every word equally = animating none.
- Respect reduced-motion settings on web; in video, avoid flashing
  >3 times/second (photosensitivity) and keep captions readable
  while things move.

## Review checklist

Purpose stated in one word? Personality consistent? Durations in
band? Correct easing direction? No scale-from-0? Stagger/overlap
present? Exit handled? Still readable with motion removed?
