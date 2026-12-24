# my-video-editor (SachinSpire, original)

Free local video-editing workflow inspired by public creator workflows
(e.g. @vdmsocial carousel 2026-12-14). Original wording; no copied prompts.

## Tools (all free, verified 2026-12-15)
- yt-dlp: `~/.local/bin/yt-dlp` (2026.12.12) — download reference videos
  only where rights/ToS allow; never bypass paywalls/login walls.
- Whisper: `~/.local/bin/whisper-cli` (whisper.cpp, models in
  `~/video-tools/whisper.cpp/models/`, base.en + large-v3) — word timing.
- FFmpeg 8.1.2: `/usr/bin/ffmpeg` — cut, caption burn-in, render.
- Related skills: rea-video (shot breakdown), yt-edit, ig-reel,
  motion-design, remotion-best-practices.
- Claude desktop app: NOT installed — Claude Code power needs a paid
  plan; Muse runs this workflow free instead.

## Folders
- `~/workspace/videos/reference/` — 3-5 reference videos to learn style
- `~/workspace/videos/projects/` — raw takes in, edited video out

## Workflow
1. Put 3-5 reference videos (own/licensed/public) in reference/.
2. Break them down with rea-video: cuts, pacing, captions, transitions,
   SFX, camera movement. Write style notes; never copy footage/scripts.
3. Drop raw take in projects/. Transcribe with whisper-cli for word timing.
4. Show edit plan first (cuts, retake removal, captions, animations,
   SFX/3D/motion per standing rule) before rendering.
5. Render with FFmpeg/HyperFrames. QA: real motion (not slides), SFX
   audible on cuts, spoken words match visuals, captions synced.
6. Human (alix) final approval before posting.

## Rules
- Free only, no paid plan/card. No background music on PageCraft Lab;
  SFX + 3D + real motion mandatory (Dec 15 rule).
- YouTube English only; Hindi voice only for Instagram.
- Policy gate before any upload.
- IG reel voice (Dec 15, 2026): Devanagari Hindi script + female Hindi
  voice (Aria avocado_v2:MAI_01, --language hi); never Roman Hinglish
  to TTS. On-screen captions Hinglish Roman ok.
