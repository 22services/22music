# 22 Studio

A professional music studio, in English and French, with a guided, step-by-step path for each kind of track (rap beat, drill, house, melodic EDM, pop with a singer, hardstyle, remix) and every feature of FL Studio. The theory is explained in plain words.

- **Full specification:** [docs/SPEC.md](docs/SPEC.md)
  1. Feature list mapped to FL Studio equivalents
  2. UI layout and visual design (sizes, colors, fonts, motion)
  3. Theory Box system: how people learn (pedagogy), then music theory + the math behind it in three depths: Feel it, See the pattern, Do the math
  4. Plugin and instrument catalog
  5. Remix workflow (5 taps)
  6. Design principles (with testable metrics)
  8. Guided production pipelines: research-based steps for each goal, with sources and the points where they disagree
  9. Languages (English and French), first-run guidance, hosting

- **Remix any song:** 8 original demo songs (boom-bap, house, melodic EDM, trap, lo-fi, Afro house, R&B, hardstyle), or upload your own (WAV, MP3, M4A, OGG, FLAC). Tempo, key and downbeat are detected and the song is split into vocal, drums, bass and music, all inside the browser: files never leave the computer. Details and limits: SPEC §8.4.1–8.4.2
- **Guide you can leave:** "Exit guide" at any step, a completion card at the end, Esc closes the tour
- **Mockup source:** [mockup/Main.dc.html](mockup/Main.dc.html) (layout, logic, English and French text)
- **Standalone web app:** [app/](app/), built from the mockup with `python3 tools/build_app.py`
- **Put it on a server:** [DEPLOY.md](DEPLOY.md): Docker + nginx + HTTPS in three commands, plus a ready-made prompt for an assistant that manages your VPS
- **Interactive mockup** (desktop, playable): https://claude.ai/artifact/HJiLRJLGEhkb66s3DPp2Qi (private to the owner until shared)
