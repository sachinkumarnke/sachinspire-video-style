# SachinSpire Video Style

Roz wale video (YouTube, Facebook, Instagram) ka realistic style, skills aur sample.

## Rule (24 Dec 2026)
- Video realistic dikhna chahiye, gorila film sample jaisa: asli log/jagah, natural light (blue shadow vs golden), handheld camera, hard cuts, real motion, SFX.
- Slide/cartoon/stickman main visual nahi.
- Topic/language/time platform ke hisaab se: YouTube English, Facebook/Instagram Hindi.
- Style numbers: `style/estilo.md` — har video se pehle padho.
- Method: `skills/banco-referencias-filmes.md`

## Folders
- `style/` — estilo.md numeric identity
- `skills/` — video related saari skills
- `specs/` — roz ke video ki spec (date-wise)
- `samples/` — sample video (blockout + realistic)
- `threejs/` — Three.js blockout scene + MP4 render script

## Roz ka kaam
Har din jo video bane, uski spec `specs/YYYY-MM-DD-<topic>.md` me dalo aur sample frame/video `samples/` me.

## Sample Video

![Sample video](samples/sample-animated.svg)

### Sample details
- **Naam:** Gorila film — realistic sample
- **Lambai:** 13.33 second (plan 1-4), pura film 30 second, 8 plan
- **Size:** 1280x720, 16:9
- **Kahani:** 60 meter ka safed gorila ek pahadi jaisa soya hai. Machhuaara naav me hai, pahadi khadi hoti hai. Gorila kasbe se guzarta hai kyunki uska baccha deewar ke peeche phansa hai.
- **Plan 1 (0-4s):** naav, machhuaara, pahadi khadi hoti hai, panchhi udte hain. Lens 50mm.
- **Plan 2 (4-6.8s):** tang gali, peeli ball, gorila guzarta hai. Lens 21mm.
- **Plan 3 (6.8-9.8s):** goal net, haath ki thap 8.0s par. Lens 28mm.
- **Plan 4 (9.8-13.3s):** geeli sadak, laal tower 11.0s par takrata hai, girta hai, dhool 12.6s par camera ko nigal leti hai. Lens 24mm.
- **Roshni:** neeli chhaon vs sunehri dhoop, sirf gorila ke upar sona.
- **Camera:** haath me pakda, halka hilta hua, aankh ki unchai, hard cut.
- **Awaz:** asli awaz — paani, kadam, concrete tootna, sheesha girna. Music nahi.
- **Rule:** 1 gorila, 1 baccha, 1 laal tower. Screen par text nahi.
- **Style numbers:** style/estilo.md
- **Method:** skills/banco-referencias-filmes.md

Roz wale video isi realistic type me banege: YouTube long + Shorts, Facebook Hindi long + Reel, Instagram reel.

## Canal LABS se seekhi techniques (24 Dec 2026)
Channel: youtube.com/@canal-labs — video banane ke tareeke, sab original use ke liye, copy kabhi nahi.
1. C++ 2D character in 3D world (historias-em-codigo, 15 prompts, movimento graph) — free, story Shorts ke liye
2. Three.js blockout -> realistic film spec (fichas, lens numbers, draft video model ko nahi bhejna) — free
3. Fábrica de Shorts: Three.js + Remotion, narration ki lambai = video ki lambai — free
4. Edit Labs AI styles: podcast cuts, layered collage, Vox explainer, archive documentary — free core
5. Espaço em código: Three.js science Shorts, ek shabd caption, shabd-visual match check — method only
6. Style method: reference frames -> estilo numbers -> ek frame compare -> library -> skill
7. Critic agent 2 rounds + proof image gate render se pehle
Pura detail: CANAL-LABS-LEARNINGS.md (PageCraft workspace)
