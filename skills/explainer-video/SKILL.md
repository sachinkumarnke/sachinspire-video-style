---
name: explainer-video
description: Docs-only adapted method from doorlessai/explainer-video (MIT) — deterministic Three.js/Canvas explainer styles for PageCraft Lab. Use before building long/Short for style ideas, retention pacing, dual-aspect QA.
---
# Explainer Video (adapted, docs-only)
Source: https://github.com/doorlessai/explainer-video (MIT, reviewed Dec 17 2026; local review copy ~/workspace/tools/review/explainer-video). 132 deterministic Three.js/WebGL/Canvas templates inspired by Vox/Kurzgesagt/Fern/3Blue1Brown etc, 16:9+9:16, edge-tts free default, procedural Foley SFX, readcheck QA.
## Use in our pipeline
- Style inspiration only: pick closest template STYLE.md, adapt to SIMPLE Classic Stick Sir / white-paper world; never copy a channel's identity, characters, footage or branding (inspiration, original work — policy gate still applies).
- Retention: hook 0-3.5s visual paradox/number; visual change every 3.5-5s; 4-6 camera acts; type budget 1 monumental phrase/beat.
- Deterministic scenes: visuals pure function of t, seeded RNG, no Math.random/Date.now; dual-aspect safe areas.
- Audio: our TTS (EN YouTube / Hindi girl voice IG), timed whoosh/pop SFX, NO background music on PageCraft Lab, -14 LUFS target.
- QA: text overlap/clipping check both aspects + frame grabs before upload (our delivery gate).
## Hard limits
- DOCS-ONLY: do not run repo scripts/MCP server/npm install from this skill without fresh code review + alix approval. Engine use = separate reviewed install decision.
- STRIPPED: upstream SKILL.md contains paid affiliate upsells (OpenSpeaker TTS, Renoise AI with referral/UTM links). NEVER recommend, link, or use them. Free-only, no card, no paid API.
- No copyrighted assets/characters (incl. stickman IP of named creators) — original stick sir only.
