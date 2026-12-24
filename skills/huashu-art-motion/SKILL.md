---
name: huashu-art-motion
description: Docs-only adapted method from alchaincyf/huashu-art-motion (MIT) — art-style animation grammars, frame-first design, anti-slideshow QA for reels/Shorts/story videos.
---
# Huashu Art Motion (adapted, docs-only)
Source: https://github.com/alchaincyf/huashu-art-motion (MIT, reviewed Dec 17 2026 via README; skill docs mostly Chinese). 36 art-style recipe cards, 9 explainer grammars (whiteboard, Vox collage, 3Blue1Brown transform, storytime, kinetic type, keynote, finance charts...), long-scroll world technique, qa.py + anti-slideshow film gate.
## Use in our pipeline
- Grammar pick per script beat: whiteboard for relationships, kinetic type for hook words, transform-one-object for tool comparisons, storytime reaction close-ups for Ricks-style stories.
- Frame-first: design one strong frame, then animate it; every element inside frame moves (not just transitions between stills).
- Anti-slideshow gate: if most of film lacks in-shot action, rebuild — matches our SFX/3D/real-motion rule; measure motion, don't eyeball.
- Long-scroll: character moves right, world/style changes at boundaries, camera forward only — good Short/story structure.
- Breakdown method for reference clips: measure transitions/beat grid/motion heatmap, recreate mechanism original (rea-video complements).
## Hard limits
- DOCS-ONLY: do not run its scripts/engine/uv/Playwright installs without fresh code review + alix approval.
- Character likenesses in repo (Huashu, Clawd) NOT MIT-licensed for our use — never use. Rick & Morty style = copyrighted IP, never use. Famous paintings: only CC0/public-domain sources, redrawn original.
- Music synthesis in repo: PageCraft Lab = NO background music. Voice/image generation optional upstream = use only our free stack, no paid provider/card.
