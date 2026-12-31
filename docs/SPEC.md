# 22 Studio: Product Specification

> **A professional music studio with a guided path for every kind of track, and every feature of FL Studio.**
> It looks and works like a real production tool. The words and the music theory stay simple enough for a first-timer. Pick a goal (rap beat, drill, house, melodic EDM, pop with a singer, hardstyle, remix), follow the steps, and finish a track that is ready to send to an artist or release.

| | |
|---|---|
| **Document** | Product & design specification, v2.0 (v2 adds the professional design direction in §2.0 and the guided production pipelines in §8) |
| **Date** | 2026-12-15 |
| **Platforms** | iPad / Android tablets (primary, touch-first), Windows & macOS desktop (mouse + keyboard + touch), phones (reduced layout) |
| **Guide** | The **Production Path** (step bar) and the **Step Guide** panel (§2.0, §8). The v1 mascot is dropped |
| **Parity target** | FL Studio Producer/Signature/All Plugins edition feature set (Image-Line, versions 21 → 2025) |

---

> **Start with [section 10](#10-the-working-studio-current-version)** for what the current app does.

## Table of contents

0. [Product vision in one page](#0-product-vision-in-one-page)
1. [Feature list mapped to FL Studio equivalents](#1-feature-list-mapped-to-fl-studio-equivalents)
2. [UI layout and visual design](#2-ui-layout-and-visual-design)
3. [Theory Box system (pedagogy, theory + math)](#3-theory-box-system)
4. [Plugin and instrument catalog](#4-plugin-and-instrument-catalog)
5. [Remix workflow](#5-remix-workflow)
6. [Design principles](#6-design-principles)
7. [Appendices](#7-appendices): coverage checklist, data models, risks, references
8. [Guided production pipelines](#8-guided-production-pipelines): research-based steps for each goal
9. [Languages, first-run guidance and hosting](#9-languages-first-run-guidance-and-hosting)

---

## 0. Product vision in one page

**The problem.** FL Studio is one of the most powerful music tools in the world, but a first-time user meets about 40 windows, hundreds of small icons and terms like "insert slot", "PDC" and "mod X". Children, and most beginners, give up before they hear something they like.

**The answer.** 22 Studio has **one audio engine** and **three ways to look at it**, so nothing a beginner makes ever has to be redone in a "real" tool:

| Level | Who it is for | What you see | Touch target minimum |
|---|---|---|---|
| 🟢 **Play** | Total beginners of any age | 7 big rooms, toys instead of windows, scale-locked notes, no numbers unless asked | 64 pt (primary actions 96 pt) |
| 🟡 **Make** | Hobbyists and growing learners | Adds note lengths, effects racks, automation drawing and the Theory Sidecar open by default | 56 pt |
| 🔴 **Pro** | Producers | Full FL-parity: every parameter, numeric entry, 125 mixer tracks, event editor, FL-style shortcuts | 32 pt (mouse), 44 pt (touch) |

The level is a **view**, not a different project. A beat made in Play mode opens in Pro mode with every parameter intact, and the other way round. Any single control can be "popped" to Pro by long-pressing it (see §2.9), so no one is ever locked out of a feature.

**The standout feature.** Every musical thing on screen (a note, a chord, the tempo, the key, a fader, an effect knob) can be tapped to open a **Theory Box**: a large, touchable card that explains the music *and the math behind it* at three reading levels, with sound and animation (§3).

---

## 1. Feature list mapped to FL Studio equivalents

Legend: **Starter layer** = how it appears in Play/Make. **Pro layer** = what is exposed in Pro mode (FL parity). ⭐ = goes beyond FL Studio.

### 1.1 Core workspace map

| FL Studio feature | 22 Studio name | Starter layer (Play / Make) | Pro layer (FL parity) |
|---|---|---|---|
| Channel Rack | **Toy Box** | A shelf of instrument "toys", each with a face, a color and a shape. Tap = hear it, drag = reorder. | Full channel list, channel groups/filters, target mixer track, channel color/icon, clone, delete, replace, layer channels, MIDI Out channels |
| Step Sequencer | **Beat Grid** | Rows of big bouncy pads; tap to light, swipe to paint. A ball hops across the pads as the playhead. | Variable steps per pattern (1–512), per-step graph editor (velocity, release, fine pitch, pan, mod X, mod Y, shift), Fill every N, Rotate, Randomize, swing |
| Patterns | **Idea Cards** | Each loop is a colored card with a doodle thumbnail. "+" makes a new idea; shake the card to duplicate it. | Pattern selector, clone, rename, color, split by channel, set length, pattern clips in the playlist |
| Piano Roll | **Melody Garden** | Rainbow lanes, one per note in the current scale, so no wrong notes in Play mode. Notes are jelly beans you stretch. | Chromatic grid, all note properties (velocity, release, pan, mod X/Y, fine pitch, MIDI channel/color, slide, portamento), every tool in §1.3 |
| Playlist / Song view | **Song Train** | Tracks are rails, ideas are train cars, and you build the song by coupling cars. Signposts label Intro / Verse / Chorus / Drop. | Unlimited tracks, pattern/audio/automation clips, snap, slip, slice, all tools, track groups, arrangements, markers, time-signature changes |
| Playlist clips / Performance Mode (clip launching) | **Jam Board** (clip view) | A grid of glowing squares; tap one to launch it on the next bar. Good for live jamming. | Launch quantize, launch modes (trigger/gate/toggle/retrigger), follow actions ⭐, controller mapping (Launchpad/APC-style), record jams into Song Train |
| Mixer | **Mix Desk** | Each track is a "Slider Buddy": a tall fader with a face that gets nervous and turns red when it is too loud. | 125 insert tracks + Master + Current, 10 effect slots per track, sends, sidechain routing, built-in 3-band EQ, stereo separation, phase invert, swap L/R, latency/PDC, mixer states, docking, disk-record arm |
| Automation Clips | **Magic Lines** | Draw a line over any knob's movement with your finger; the knob follows it while the song plays. | Automation clips with tension curves, LFO generator, point types (single/double curve, hold, stairs, pulse, wave, smooth), event editor, "Init song with this position" |
| Edison (sample editor) | **Sound Scissors** | A giant waveform. Cut, fade, flip, stretch, and "find the beats" with one button. | Destructive & non-destructive editing, regions, loop points, noise reduction, spectral view, blur, EQ, convert-to-score (audio→MIDI), beat detection |
| Browser | **Treasure Chest** | Cubbies of sounds by family; every preview plays in time and in key with your song. Favorites get a star. | Folder tree, packs, project contents, plugin database, recent files, tags, search, preview volume, drag-and-drop |
| Plugin Picker / Plugin Database | **Plugin Zoo** | Plugins grouped by what they *do* ("Make it echo", "Make it crunchy"), each with an animal mascot and three big knobs. | Full plugin manager: VST2, VST3, AU (macOS), CLAP ⭐, favorites, categories, scan/verify, wrapper settings |
| Render / Export | **Share Party** | Big tiles: "Song", "Studio quality", "Stems", "Video", "Ringtone". One tap. | WAV/MP3/OGG/FLAC/MIDI, 16/24/32-bit float, 44.1–192 kHz, dither, resampling quality, tail modes, split mixer tracks (stems), loudness target ⭐ |
| ZGameEditor Visualizer / Fruity Video Player | **Movie Maker** | Pick a scene (Bloop dancing, falling notes, waveform, lyrics) and get an MP4 to share. | Scene stack, layer effects, audio-reactive parameters, resolution/fps/bitrate, video import + sync |

### 1.2 Channel Rack & Step Sequencer details

| FL feature | 22 Studio Starter layer | Pro layer |
|---|---|---|
| Channel settings (Sampler: SMP/INS/MISC/FUNC) | "Toy settings" card: 3 big knobs (Tone, Length, Space) | Full sampler: sample start, loop, reverse, time-stretch, envelopes (AHDSR) for volume/pan/cutoff/res/pitch, LFOs, filter types, arpeggiator, keyboard range/root note, polyphony, portamento, slide, mixer track target |
| Graph editor | Long-press a pad, then a "pad sheet" with sliders for Loud, Pitch, Left/Right | All graph lanes and per-step numeric entry |
| Swing | **Wobble** slider (0–100%) with a dancing Bloop | Global and per-channel swing (⭐ per channel), groove templates ⭐ |
| Fill each N steps | "Every 2 / Every 4" bubbles | Fill each N, custom offset |
| Randomize / Rotate | 🎲 Dice / ⟲ Spin buttons per row | Randomize with seed, density, velocity range; Rotate left/right by step |
| Layer channels | "Stack toys" by dragging one toy onto another | Layer channel with children, random/crossfade layering |
| MIDI Out channel | Hidden (Pro only) | Port, channel, program/bank, mappable knobs |
| Channel groups / filter | Shelves by family (Drums, Melody, Vocals…) | User groups, filter by group |
| Audio clip / Automation clip channels | Created automatically | Visible and editable |

### 1.3 Piano Roll tools (all mapped)

| FL Piano Roll tool | 22 Studio name (Starter) | What it does |
|---|---|---|
| Draw / Paint | **Pencil** / **Paint roller** | Place one note / paint many notes |
| Delete, Mute | **Eraser**, **Sleepy** (mute note) | Remove / silence notes without deleting |
| Slice | **Knife** | Cut a note in two |
| Select, Zoom | **Lasso**, **Magnifier** | |
| Playback (scrub) | **Finger play** | Drag over notes to hear them |
| Stamp (chords/scales) | **Chord Stamps** | Tap a chord name and stamp it; the stamp follows the key |
| Scale highlighting / snap to scale | **Rainbow Lanes** (default in Play) | Only notes in the key are shown/allowed |
| Ghost notes | **Shadow notes** | See other instruments' notes faintly |
| Quantize | **Tidy Up** | Pulls notes onto the grid (strength slider in Make/Pro) |
| Chop | **Chopper** | Splits notes into repeated shorter notes |
| Glue | **Glue** | Joins touching notes of the same pitch |
| Strum | **Strum** | Offsets chord notes like a guitar strum |
| Arpeggiate | **Arp Spinner** | Turns chords into note patterns (up, down, up-down, random) |
| Flip | **Mirror** | Flips notes in time or pitch |
| Randomize | **Surprise Me** | Random notes inside the scale |
| LFO tool | **Wave Maker** | Draws wavy shapes into a note property |
| Limit | **Fence** | Keeps notes inside a pitch range |
| Riff Machine | **Riff Machine** ("Tune Factory" in Play) | Generates melodies/chord progressions from rules |
| Claw Machine | **Claw** | Picks every Nth note out of a pattern |
| Articulate | **Shape** | Adjusts note lengths/velocities by rule |
| Scale levels | **Ramp** | Gradually changes velocity over a selection |
| Legato | **Connect** | Extends each note to the next |
| Note properties (velocity, release, pan, mod X/Y, fine pitch) | Velocity is a "jelly bean brightness"; others in Pro | Event lanes beneath the grid |
| Slide / Portamento notes | **Slide** | Glides pitch between notes |
| Score logger ("Dump score log") | **"Wait, what did I just play?"** button | Recovers everything played in the last 5 minutes, even when not recording |
| Note color / MIDI channel groups | Note colors | 16 colors ↔ MIDI channels |
| Time markers, ghost channel, import/export MIDI | Pro | Full |
| MPE | ⭐ "Squishy notes" on MPE controllers | Per-note pitch bend, pressure, timbre (Y) |

### 1.4 Playlist / Song view

| FL feature | 22 Studio |
|---|---|
| Pattern clips, audio clips, automation clips | Train cars (pattern), waveform cars (audio), ribbon cars (automation) |
| Tracks, track names/colors/icons, track groups | Rails, with collapsible "rail yards" (groups) |
| Snap (bar/beat/step/none, line, cell) | Magnet button (Play: always "beat"); Pro: all snap values |
| Tools: draw, paint, delete, mute, slip, slice, select, zoom, playback | Same toolset with toy icons |
| Make unique / Split by channel / Consolidate (render) | "Make it its own" / "Unstack" / "Bake" |
| Arrangements (multiple) | **Versions**: tabs like "Long version", "Radio edit", "Remix" |
| Markers (start, loop, time signature, pause, skip, jump, punch) | Signposts: 🚩 section, 🔁 loop, ⏸ pause, ⏭ skip |
| Time signature changes | Fraction signpost (tap it to open a Theory Box) |
| Tempo automation | "Speed line" Magic Line on the timeline |
| Audio recording in playlist | Big Red Mic records directly onto a rail |
| Recording takes & comping | ⭐ Take lanes: swipe through takes, tap best bits to build a comp |
| Clip properties (stretch mode, pitch, fades, reverse, normalize) | Clip card with Fade handles, Flip, Pitch dial, "Fit to tempo" |
| Performance Mode | **Jam Board** (§1.1) |
| Song sections | ⭐ Section blocks: duplicate a whole Chorus across all rails |

### 1.5 Mixer

| FL feature | 22 Studio Starter layer | Pro layer |
|---|---|---|
| Insert tracks (125), Master, Current | Auto-created per toy; Master is "The Big Speaker" | 125 inserts + Master + Current (127 total), manual routing |
| Effect slots (10 per track) | 3 "sticker slots" in Play, 10 in Pro | Slots with mix knob, enable, reorder, presets |
| Send routing | Drag a colored **cable** from one Slider Buddy to another | Routing matrix, send levels, pre/post fader ⭐ |
| Sidechain | Dashed cable: "When the kick hits, everyone ducks" preset | Sidechain to any effect input |
| Track EQ, pan, volume, stereo separation | Pan is a seesaw, volume is the fader | Numeric dB, 3-band EQ, stereo sep., invert phase, swap L/R |
| Meters | Fizzy soda meter (green → yellow → red bubbles) | Peak/RMS/LUFS ⭐, gain-reduction meters |
| PDC / latency, Smart disable | Automatic | Manual latency per track, smart-disable toggle |
| Disk recording / input routing | Big Red Mic chooses input automatically | Input selector per track, arm, monitoring |
| Mixer states / presets | "Saved mixes" | Save/load mixer state |
| Link channels to mixer | Automatic | Link selected channels to tracks (starting/selected) |
| Master limiter | ⭐ **Safety Bubble**: always-on limiter at −0.3 dBTP so nothing ever clips or hurts ears (can be removed in Pro) | Bypassable |

### 1.6 Automation & control

| FL feature | 22 Studio |
|---|---|
| Automation clips | **Magic Lines** (draw with finger; tap "Record my moves" to capture knob gestures) |
| LFO in automation clip | "Make it wave" button: choose wave, speed in beats |
| Event editor | Pro: event lanes with numeric editing |
| Formula controller | Pro: **Formula Box**, and a Theory Box explains the formula |
| Envelope controller, Peak controller, Keyboard controller, X-Y controller | **Shape Follower**, **Loudness Follower**, **Key Follower**, **XY Pad** (big touch pad, the favorite toy) |
| Link to controller / Multilink | Tap knob, then "Learn", then wiggle your hardware knob |
| Last tweaked | "Last thing I touched" chip |
| Macros (Python scripting) | Pro: Macro scripting (Python) ⭐ plus visual macro builder |

### 1.7 Audio editing, time and pitch

| FL feature | 22 Studio |
|---|---|
| Edison | **Sound Scissors** (§1.1) |
| Slicex / Fruity Slicer | **Loop Chopper**: auto-slices by beats or transients; each slice becomes a pad |
| Time-stretch modes (resample, stretch, élastique-class algorithms) | "Fit to tempo" (auto), Pro: Resample / Stretch-Pro / Transient-safe / Monophonic / Speech modes |
| Pitch shift, formant | Pitch dial with "Keep voice natural" toggle (formant preservation) |
| Newtone (pitch correction editing) | **Pitch Painter**: blob view of sung notes; drag blobs to correct pitch |
| Pitcher (real-time correction/harmonization) | **Tune Buddy**: Natural → Robot slider; Harmony voices |
| Stem separation (FL 2024) | **Stem Splitter**: vocals / drums / bass / instruments (/ guitar / piano in Pro) |
| Audio → MIDI (Edison convert to score) | "Turn my humming into notes" |

### 1.8 Recording & input

| FL feature | 22 Studio |
|---|---|
| Record (audio, notes, automation, score) | **Big Red Mic** + "What to record" filter (Pro) |
| Metronome, count-in | **Tick-Tock Bird** pecks on beats; 1-bar count-in by default |
| Loop recording / blend notes | Loop record makes takes; "Add to what I played" toggle |
| Step recording | Pro: step entry mode |
| Typing keyboard to piano | Keyboard keys become piano keys (shown as an overlay) |
| Wait for input to start recording | "Start when I start" |
| Tempo tapper | **Tap the Beat**: tap the heart 4+ times |
| Touch keyboard / pads | On-screen giant keys, drum pads, chord strips, XY pad |

### 1.9 MIDI & hardware

| FL feature | 22 Studio |
|---|---|
| MIDI controller auto-detection, generic & specific scripts | Plug in → "Hi, new friend!" toast → it works |
| Python MIDI scripting | Pro: controller scripting API |
| MIDI import/export (file) | Drag a .mid in → Idea Card; export from Share Party |
| MIDI Out | Pro: MIDI Out channels |
| MIDI clock sync (send/receive), MTC | Pro |
| MPE | ⭐ Full MPE |
| MIDI 2.0 (high-resolution) | ⭐ Supported where the OS supports it |
| Ableton Link-style wireless tempo sync | ⭐ "Play with friends" on local network |
| FL Studio Remote (tablet as controller) | ⭐ "Remote" companion mode: a phone becomes a pad controller |

### 1.10 Project, workflow and cloud

| FL feature | 22 Studio |
|---|---|
| Templates | **Starter Songs**: "Lo-fi", "Pop", "Trap", "Orchestra", "Video game", "Empty" |
| Autosave / backups | Every change is saved; ⭐ **Rewind Ribbon** shows the project's history as a scrubbable timeline |
| Undo history | Unlimited undo ("Oops") + history list |
| Project info / song info | Song card (title, artist, cover drawing, mood) |
| Project bones / export project data (zip) | "Pack my project" (all samples included) |
| Themes | Day / Night / High-contrast / Calm (low saturation) |
| Hint bar | **Bloop says…** bubble (can be muted) |
| Multi-monitor, detached windows | Desktop Pro: detachable rooms |
| Multi-touch support | Native, everywhere |
| FL Cloud: sounds library | Treasure Chest online packs |
| FL Cloud: AI mastering | **Shine** button (mastering assistant with reference genre) |
| FL Cloud: distribution | ⭐ Share Party → "Release" (adult account only, see §6) |
| AI assistant (FL 2025 "Gopher") | **Ask Bloop**: answers "how do I…" questions and can do the step for you |
| Loop starter / song starter (recent FL Cloud features) | **Starter Songs** + "Give me an idea" generator |
| Plugin wrapper (presets, latency, threading) | Pro: per-plugin wrapper sheet |
| Audio settings (ASIO/CoreAudio, buffer, sample rate) | Auto in Play/Make; Pro: full device settings |
| Open formats | ⭐ Import/export **DAWproject** (open format), MIDI, stems; note: `.flp` is a proprietary format, so FL project import is best-effort (MIDI + audio + mixer routing) |

> Version note: FL Studio feature names above follow the Image-Line online manual. Cloud/AI features (stem separation, mastering, assistant, loop starter) were added from FL Studio 2024 onward and change quickly; check the current Image-Line changelog before claiming exact parity in marketing.

---

## 2. UI layout and visual design

### 2.0 Design direction v2: a professional studio with plain words

**Why v2.** The v1 "Candy Lab" toy styling (§2.2–2.6: cream background, Baloo 2 font, soft-clay buttons, the Bloop mascot, confetti) looked like a children's game. Users who want to make tracks like David Guetta or the producers behind Ninho need a tool that *looks* like what professionals use. v2 keeps every feature and the plain-language theory, and replaces the toy look with a professional studio look.

**The rule: professional look, plain words.**

| What | Professional (keep) | Plain (keep) |
|---|---|---|
| Visual design | Dark studio UI, dense but calm, real transport, real mixer strips, real piano roll | One accent color for "what to do next", one for "learn" |
| Words | Real terms that producers use (BPM, 808, stems, headroom, sidechain) | Each real term has a "Why it works" card with Feel it / See the pattern / Do the math (§3) |
| Process | Same stages as real production: songwriting → arranging → recording → editing → mixing → mastering (Waves; EDMProd) | Split into small steps with checkboxes, for one goal at a time (§8) |

The v1 room content (Beat, Melody, Song, Mix, Sounds, Remix), the Theory Box system (§3), the plugin catalog (§4) and the Remix flow (§5) all stay. Where §2.2–2.6 disagree with this section, this section wins.

#### 2.0.1 Main screen (desktop 1440 × 900; tablet uses the same layout at 1194 × 834 with a narrower guide)

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 22 Studio │ Night Drive  ■ ▶ ●  1.1.1      [– 140 BPM + ⓘ] [A minor ⓘ] [4/4] ↶ ↷ [Guided|Free] [Export] │ 60
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ RAP BEAT  ✓ Setup ❯ Melody ❯ Drums ❯ 808 ❯ Arrange ❯ Vocal space ❯ Export               │ 68  ← Production Path
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ Setup  Beat  Melody  Song  Mix  Sounds  Remix  Export                                    │ 44  ← workspace tabs
├────────────┬───────────────────────────────────────────────────────┬─────────────────────┤
│ TRACKS     │  Active workspace                                     │ STEP 2 OF 7         │
│ ▌Kick   M S│  (step sequencer, piano roll, arrangement,            │ Melody              │
│ ▌Clap   M S│   mixer, browser, remix, export)                       │ ☐ task  ☐ task      │
│ ▌Hi-hat M S│                                                       │ [Mark done · next]  │
│ ▌808    M S│                                                       │ ── Why it works ──  │
│ + Add track│                                                       │ Feel / See / Math   │
├────────────┴───────────────────────────────────────────────────────┴─────────────────────┤
│ ● Step 2 of 7: Melody · Rap beat                                140 BPM · A minor · 48 kHz │ 30
└──────────────────────────────────────────────────────────────────────────────────────────┘
   210 px                                                               360 px (hidden in Free)
```

- **Production Path** (step bar): chevron steps for the chosen goal, like an order-tracking bar in business software. States: *done* (dark teal + check), *current* (teal, dark text), *upcoming* (grey). Clicking any step jumps to it: the path guides but never locks.
- **Workspace tabs**: the tools stay reachable at all times. Each step opens the right tab for you, but the user can change tab freely.
- **Step Guide** (right): the step's tasks as checkboxes, one-click actions (for example "Set 140 BPM", "Load trap drums", "Set master to −6 dB"), the **Mark done · next** button, and the "Why it works" card for the step's theory (§3).
- **Guided / Free**: Free hides the Step Guide for experienced users. The ⓘ buttons still open theory cards, and the guide comes back for them.

#### 2.0.2 Tokens

| Token | Value | Use |
|---|---|---|
| `bg` | `#0E1014` | App background |
| `panel` / `panel-2` | `#161920` / `#12151B` | Bars, side panels |
| `raised` | `#1A1E26`, `#1F232C`, `#232833` | Cards, inputs, empty pads |
| `line` | `#2A2F3B` | 1 px borders |
| `text` / `text-2` / `text-3` | `#ECEFF4` / `#A3ABBD` / `#8A93A6` | Text: 16.5 : 1, 8.3 : 1, 6.2 : 1 on `bg` (all pass WCAG AA 4.5 : 1) |
| `accent` | `#2EC4B6` (dark text `#0E1014` on it) | Play, current step, primary action |
| `accent-done` | `#1D4F4A` | Completed steps and states |
| `learn` | `#F5B83D` | Everything that opens theory (ⓘ, "Why it works") |
| `danger` | `#F2545B` | Record, clipping |

Track colors (always paired with a name, never color alone): Kick `#F2545B`, Clap/Snare `#F28C38`, Hi-hat `#F5C542`, Perc `#A3E635`, 808/Bass `#8B6CF6`, Keys `#38BDF8`, Synth `#2EC4B6`, Strings `#EC6FA9`, Brass `#C9963A`, Woodwinds `#4ADE80`, Vocals `#5B7CFA`.

**Type**: Inter (UI, 12–22 px; 600–700 for headings), JetBrains Mono (BPM, bar position, dB, formulas). Both are SIL OFL. **Shape**: 6–10 px radius, 1 px borders, no drop shadows except a 3 px inner shade on lit pads. **Targets**: ≥ 40 px on desktop, ≥ 44 pt on touch (Apple HIG). **Motion**: 150–250 ms fades only, off with Reduce Motion. No confetti, no mascot, no emoji in the UI.

#### 2.0.3 Mockup

The interactive mockup of v2 is the "22 Studio · guided production" board in the project's design canvas, and its source is kept in `mockup/Main.dc.html`. It implements all seven goals of §8, the step bar, the Step Guide and 13 live "Why it works" cards (tempo, time signature, swing, key, scale, chord, 808/bass, groove, song length, vocal space, harmonics, level, remix fitting).

### 2.1 Canvas and breakpoints

| Device class | Reference size | Layout |
|---|---|---|
| Tablet landscape (**primary**) | 1194 × 834 pt (11" iPad) | Full layout below |
| Desktop | 1440 × 900 px and up | Same layout; rooms can be detached in Pro |
| Tablet portrait | 834 × 1194 pt | Toy Box becomes a top strip; Sidecar is a bottom sheet |
| Phone | 390 × 844 pt | One room at a time, dock at bottom, Toy Box as a swipe-up drawer |

Spacing uses an **8-pt grid**. Corner radius: 24 pt for cards, 20 pt for pads, full-round for transport buttons.

### 2.2 The main screen (tablet landscape)

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (72pt)                                                                   │
│ [🏠] [🎵 "My Song" ✎]   [⏹] [ ▶ PLAY 96pt ] [⏺]  [🔁]   [♥ 120 BPM] [🔑 C major] │
│                                          [↶ Oops] [↷]  [💡 Theory] [🟢🟡🔴] [🎉 Share]│
├──────────┬───────────────────────────────────────────────────────┬───────────────┤
│ TOY BOX  │                  CENTER STAGE                         │ THEORY        │
│ (128pt)  │            (the active room lives here)               │ SIDECAR       │
│          │                                                       │ (320pt,       │
│ 🔴 Kick  │   e.g. Beat Grid:                                     │  collapsible) │
│ 🔴 Snare │   ● ● ○ ○ │ ● ○ ○ ○ │ ● ● ○ ○ │ ● ○ ● ○                 │               │
│ 🔴 Hat   │   ○ ○ ○ ○ │ ● ○ ○ ○ │ ○ ○ ○ ○ │ ● ○ ○ ○                 │ Cards appear  │
│ 🟣 Bass  │   ● ○ ● ○ │ ● ○ ● ○ │ ● ○ ● ○ │ ● ○ ● ●                 │ here when you │
│ 🟡 Piano │                 ⚽ ← bouncing playhead ball             │ tap a Theory  │
│ ➕ Add   │                                                       │ Box           │
│          │                                                       │               │
├──────────┴───────────────────────────────────────────────────────┴───────────────┤
│ ROOM DOCK (88pt):  [🥁 Beat] [🎹 Melody] [🚂 Song] [🟪 Jam] [🎚 Mix] [🧰 Sounds] [🌀 Remix] │
└──────────────────────────────────────────────────────────────────────────── (Bloop)┘
```

- **Top bar**: Play is the single biggest control on screen (96 pt circle, Play-green). Stop and Record are 64 pt. Tempo and Key are "pills" that are themselves Theory Boxes (tap → explanation; drag up/down → change value).
- **Toy Box** (left, 128 pt wide): each instrument is a 112 × 88 pt tile with family color, family shape, a face, and the name. Tapping a tile plays its sound; the face sings. Drag to reorder; drag onto Mix Desk to route.
- **Center Stage**: the active room. Room transitions slide horizontally (280 ms, ease-out) so the user feels they "walk" between rooms.
- **Theory Sidecar** (right, 320 pt): closed by default in Play mode (a lightbulb tab peeks out), open in Make. Long text never covers the music; it lives here.
- **Room dock** (bottom, 88 pt): 7 rooms, each a 96 × 72 pt rounded tile with an icon and a label. The active room tile rises 8 pt and glows.
- **Bloop** (bottom-right, 72 pt): idle bounce on beat; tap for help ("Ask Bloop").

### 2.3 Color system ("Candy Lab")

**Surfaces & text**

| Token | Day | Night | Use |
|---|---|---|---|
| `bg` | `#FFF8EC` (warm cream) | `#1B1640` (deep indigo) | App background |
| `surface` | `#FFFFFF` | `#2A2360` | Cards, rooms |
| `surface-sunk` | `#F3EAD8` | `#140F33` | Grids, wells |
| `ink` | `#2B2350` | `#F6F2FF` | Text (contrast ≥ 7:1 on bg) |
| `ink-soft` | `#6B6390` | `#B8B0DE` | Secondary text (≥ 4.5:1) |
| `play` | `#2FD47F` | `#3BE68E` | Play, success |
| `record` | `#FF3B5C` | `#FF5470` | Record |
| `oops` | `#FFB020` | `#FFC24D` | Undo, warnings that are not errors |

**Instrument families: color + shape + icon, so the app never relies on color alone (color-blind safe)**

| Family | Color | Shape | Icon |
|---|---|---|---|
| Drums | Tomato `#FF4D5E` | ● circle | drum |
| Bass | Grape `#7A5CFA` | ■ square | big string |
| Piano / Keys | Lemon `#FFD23F` | ▬ rounded bar | keys |
| Guitar | Tangerine `#FF8A1F` | ▲ triangle | pick |
| Synth | Sky `#18C3FF` | ★ star | lightning |
| Strings | Bubblegum `#FF6FB5` | ◆ diamond | violin |
| Brass | Bronze `#C98B2B` | ⬢ hexagon | trumpet |
| Woodwinds | Leaf `#2FD47F` | 💧 teardrop | flute |
| Percussion | Teal `#00B3A4` | ⬟ pentagon | shaker |
| Vocals | Cobalt `#4C6FFF` | 💬 speech bubble | microphone |

**Theory Box categories** (each glows in its color): Scales = Mint `#3EE6B0`, Chords = Pink `#FF7AC8`, Rhythm & Time = Orange `#FF9F43`, Keys & Circle = Violet `#9B7BFF`, Sound Science = Cyan `#3AD0FF`, Mix Math = Yellow `#FFD84D`.

**Scale degree colors (Rainbow Lanes)**: degree 1 red `#FF4D5E`, 2 orange `#FF8A1F`, 3 yellow `#FFD23F`, 4 green `#2FD47F`, 5 teal `#00B3A4`, 6 blue `#4C6FFF`, 7 violet `#9B7BFF`. The root (degree 1) is always red, so "home" is always the same color in every key.

### 2.4 Typography

| Role | Font | Size (Play / Pro) |
|---|---|---|
| Display / room titles | **Baloo 2** ExtraBold (rounded, friendly) | 32 / 24 pt |
| Labels & body | **Lexend** (designed for reading ease) | 20 / 14 pt |
| Numbers in pills/meters | Lexend, tabular figures | 22 / 13 pt |
| Math in Theory Boxes | KaTeX-rendered math, Lexend for text | 22 / 16 pt |
| Pro numeric fields | JetBrains Mono | 13 pt |

All three fonts are open-licensed (SIL OFL). Line length in Theory cards: max 45 characters in the Feel-it depth, 65 in Do-the-math.

### 2.5 Shape, depth and material: "soft clay"

- Everything looks like squishy clay or candy: thick rounded shapes, a 2-layer soft shadow (`0 2 0 rgba(43,35,80,.18)` + `0 8 24 rgba(43,35,80,.12)`), and a 1-pt inner top highlight.
- **Press**: the element squishes to 92% scale and its shadow shrinks (pressed into the table), then springs back (spring: stiffness 400, damping 18; ~180 ms).
- **Lit pad**: fills with family color, gets an outer glow (`0 0 16` family color at 60%), and pulses gently (scale 1.00 → 1.04) when the playhead passes.
- No thin lines under 2 pt in Play/Make. Grid lines: every beat 2 pt, every bar 4 pt.

### 2.6 Motion and sound feedback

| Event | Animation | Duration | Sound / haptic |
|---|---|---|---|
| Tap pad on | Squish + color fill + 6 confetti dots | 180 ms | The pad's sound + light haptic tick |
| Tap pad off | Deflate | 140 ms | Soft "pop" (−18 dB UI sound) |
| Playhead | Ball hops pad-to-pad on an arc; squashes on landing | 1 step | none (it's the music) |
| Theory Box open | Box lifts, flips 180°, grows into the Sidecar | 320 ms | Chime in current key |
| Undo (Oops) | Rewind swirl over the changed area | 250 ms | Tape-rewind "zwip" |
| Clipping | Slider Buddy sweats, wobbles; Safety Bubble catches it | while true | none |
| Save | Bloop gives a thumbs up | 600 ms | none |
| Error (rare) | Gentle head-shake, never red flashing | 300 ms | Low "hmm" |

**Reduce Motion** setting (and the OS setting) replaces hops, flips and confetti with fades. UI sounds have their own volume slider and are always −18 dB or lower relative to music.

### 2.7 The rooms in detail

#### 🥁 Beat room (Beat Grid = Step Sequencer)
- Rows = toys from the Toy Box. Each row: toy tile (64 pt) · 16 pads (72 × 72 pt, 8 pt gaps) · Sleep (mute) · Spotlight (solo) · volume knob (56 pt).
- Pads are grouped in 4s; alternate groups use a slightly lighter well, so beats are visible without numbers.
- Pinch horizontally → change steps (8/16/32/64; Pro: any).
- Swipe across pads → paint; swipe with two fingers → erase.
- Long-press a pad → **Pad sheet** (bottom sheet, 3 big sliders: Loud, Pitch, Left↔Right; "More" opens the full graph editor).
- Row ⋯ menu → Every 2 / Every 4 / 🎲 Dice / ⟲ Spin / Copy row.
- **Wobble** (swing) slider sits top-right of the room, with a dancing Bloop that sways more as swing increases.

#### 🎹 Melody room (Melody Garden = Piano Roll)
- Left: vertical keyboard 96 pt wide; keys play when touched.
- Play mode: **Rainbow Lanes**: only the 7 notes of the key (repeated across octaves), each lane colored by scale degree, lane height 56 pt. Wrong notes are impossible.
- Make/Pro: toggle "All 12 notes" to see chromatic lanes; out-of-key lanes are grey-striped but usable.
- Notes are rounded "jelly beans"; drag the right edge to lengthen; brightness = velocity.
- Bottom toolbar (64 pt buttons): Pencil · Paint roller · Eraser · Knife · **Chord Stamps** · **Arp Spinner** · **Tidy Up** · **Surprise Me** · More (all tools in §1.3).
- **Chord strip** above the grid: 7 big chord buttons for the current key (I, ii, iii, IV, V, vi, vii°), labeled by name ("C", "Dm"…) with Roman numerals small underneath. Tap = hear; drag into grid = stamp.

#### 🚂 Song room (Song Train = Playlist)
- Rails (88 pt tall in Play) stacked vertically; Idea Cards are dragged from a tray at the top and become train cars.
- Signposts (Intro / Verse / Chorus / Bridge / Drop / Outro) can be dropped on the ruler; dragging a signpost moves the whole section.
- **Song Shapes**: one-tap structures ("Pop: Intro-Verse-Chorus-Verse-Chorus-Bridge-Chorus-Outro") that lay out empty sections to fill.
- Zoom: pinch; double-tap a car to open it in the Beat or Melody room.

#### 🟪 Jam room (Jam Board = clip launcher / Performance Mode)
- 8 × 8 grid of 88-pt squares; columns = toys, rows = scenes. Tap to launch on next bar (a ring fills to show the countdown). "Record my jam" writes it to the Song Train.

#### 🎚 Mix room (Mix Desk)
- Slider Buddies 88 pt wide, fader cap 72 × 48 pt. Face reacts: 😊 normal, 😬 near 0 dBFS, 🥵 clipping.
- 3 sticker slots per buddy (Play), tap a slot → Plugin Zoo opens filtered to effects.
- Cables: drag from a buddy's bottom "plug" to another buddy to send; cable color = source family.
- **Fix-it Fairy** button: analyzes the mix and suggests 1–3 fixes ("The bass and kick are fighting → make the kick duck the bass? [Yes]").

#### 🧰 Sounds room (Treasure Chest = Browser)
- Cubbies (180 × 140 pt) per family and per mood ("Happy", "Spooky", "Chill", "Epic").
- Every preview is auto-matched to the song tempo and key (toggle off in Pro).
- Search understands plain words: "dusty piano", "big boomy kick", "sad strings".
- "Sounds like this" button on any sound finds similar sounds.

#### 🌀 Remix room
Described in full in §5.

#### Sound Scissors (sample editor)
Opens full-screen from any audio clip: waveform 100% width, 400 pt tall; handles for start/end/fades (48-pt grab circles); buttons: ✂ Cut · ↔ Stretch · ⇄ Flip · 🔇 Quiet parts · 🎯 Find beats · 🎤→🎹 Turn into notes · ✨ Clean noise.

### 2.8 The Theory Box component (visual spec)

- **Closed state**: a glowing, gem-like rounded square, minimum 96 × 96 pt (Play) / 64 pt (Pro), category color, slight inner shine, slow "breathing" glow (opacity 0.6 ↔ 1.0, 2.4 s loop, synced to bars while playing). Label below (e.g., "C major").
- **Open state** (in the Sidecar, or as a centered 720 × 560 pt card on phones): three big depth tabs, always in the same order (§3.0 explains why):
  1. ✋ **Feel it**: plain words, a sound and something to do with your hands (play buttons, a mini-instrument, "tap the beat").
  2. 👀 **See the pattern**: an animation or picture (staircase, wave, circle, pizza…) plus the rule in words.
  3. 🧮 **Do the math**: the math, step by step, with live numbers from *your* song.
- The app's level switch only picks which tab opens first (Play → Feel it, Make → See the pattern, Pro → Do the math). Every tab is one tap away at every level, and the app remembers the user's last choice.
- **"Try it!" challenge** at the bottom (optional mini-quiz, e.g., "Make a major chord: which two jumps?").
- **Links**: "Related boxes" chips (e.g., Scale → Intervals, Key, Modes).

### 2.9 Progressive disclosure: how advanced options stay reachable

1. **Level switch** (🟢🟡🔴 in top bar): changes the whole app's density.
2. **Long-press any control → "Pop to Pro"**: that one control shows its full Pro panel without changing the level.
3. **Gear-flip on cards**: every plugin/toy card has a small gear (44 pt) in the corner; tapping it flips the card to its back side, which holds the full parameter set.
4. **"More" in every toolbar**: always the last button, always the same icon (⋯ in a circle).
5. **Search everything** (⌘K / magnifier): typing "sidechain", "PDC" or "formula controller" jumps straight to the feature, at any level.
6. **FL-style shortcut preset** in Pro: F5 Playlist, F6 Channel Rack, F7 Piano Roll, F8 Plugin Picker, Alt+F8 Browser, F9 Mixer, F12 close windows, so FL users feel at home immediately.
7. **Parental lock** (optional): a parent can pin the level (e.g., Play only) and hide Share/Release.

---

## 3. Theory Box system

### 3.0 How people learn here (pedagogy)

22 Studio is for **every beginner**: a child, a teenager, a retired engineer, a rapper who never touched a DAW. The look is playful because play lowers the fear of making mistakes, not because the user is assumed to be young. The words never talk down to anyone. Each design choice below comes from a well-established finding in learning research.

| # | Research idea | What it says | How 22 Studio applies it |
|---|---|---|---|
| 1 | **Concrete → Pictorial → Abstract** (Bruner's enactive / iconic / symbolic modes, 1966; the "CPA" approach behind Singapore math) | People understand a new idea best when they first handle it, then see a picture of it, then meet the symbols | The three depth tabs **Feel it → See the pattern → Do the math**, always in this order |
| 2 | **Sound before symbol** (Pestalozzi; Kodály method; Orff Schulwerk; Gordon's Music Learning Theory and "audiation") | Music literacy works like language: we speak before we read. Hearing and making sounds comes before naming or notating them | Every Theory Box starts with a sound or an action. Note names, Roman numerals and notation appear only after the user has heard the thing |
| 3 | **Spiral curriculum** (Bruner, *The Process of Education*, 1960) | Any idea can be taught honestly at some level, then revisited at greater depth | The same box (e.g. "fifth") comes back in the Key pill, the chord strip, the tuner and the remix fit strip, each time one layer deeper |
| 4 | **Scaffolding and fading** (Wood, Bruner & Ross, 1976) inside the **Zone of Proximal Development** (Vygotsky) | Help works best just beyond what a learner can do alone, and should be withdrawn as they improve | Rainbow Lanes and Safety Bubble start on; the app offers to switch them off once the user often works outside them. Hints become rarer as the user succeeds |
| 5 | **Cognitive load theory** (Sweller, 1988) and **multimedia learning principles** (Mayer, 2009) | Working memory is small. Segment content, cue what matters, cut decoration, pair words with pictures and sound | One idea per card, ≤ 3 sentences per depth, the picture next to the words it explains, no background music under explanations (the song ducks by 12 dB) |
| 6 | **Worked examples → completion problems** (Sweller & Cooper, 1985; Renkl) | Novices learn faster from fully worked examples, then from half-finished ones | "Do the math" is a worked example with the user's own numbers. "Try it!" is a completion problem ("Which two jumps make a minor chord?") |
| 7 | **Retrieval practice and spacing** (Roediger & Karpicke, 2006; Cepeda et al., 2006) | Recalling something later, at growing intervals, makes it stick far better than re-reading | Optional "Remember this?" prompts days later, inside the user's own song ("Your song is in G. How many sharps?") |
| 8 | **Safe start, then productive struggle** (errorless learning for first contact; Kapur's productive failure, 2008) | A first success builds confidence; later, trying before being told deepens understanding | Play mode cannot sound wrong. Make mode adds open challenges ("make the chorus feel brighter without changing tempo") with unlimited undo |
| 9 | **Constructionism** (Papert, *Mindstorms*, 1980) | People learn best while building something they care about | Theory is never a separate lesson: every number comes from the user's own song ("live numbers rule") |
| 10 | **Self-determination theory** (Deci & Ryan, 2000) | Lasting motivation needs autonomy, competence and relatedness, not pressure | No streaks, no lives, no punishments. Celebrations reward *making* things. Sharing with friends (with consent) gives relatedness |
| 11 | **Adult learning / andragogy** (Knowles, 1980) | Adults learn when the content is relevant now and they steer it | Theory appears only on tap; depth is chosen by the user, never by age; Pro users can hide hints entirely |
| 12 | **Universal Design for Learning** (CAST, UDL Guidelines 3.0) | Offer several ways to perceive, act and stay engaged | Hear + see + read for every idea; touch, mouse, keyboard, MIDI and voice input; color + shape + label |

**Tone of voice: playful, never childish.**

- Speak to the user as a fellow musician: "you", "your song". Never "little one", "buddy", "kiddo", or praise for trivial actions ("Great job pressing Play!").
- No age labels anywhere in the product: levels are named for what you do (Play, Make, Pro) and depths for how you learn (Feel it, See the pattern, Do the math).
- Avoid "easy", "simple", "just" and "obviously": they make a stuck user feel stupid.
- Analogies (staircase, pizza, clock) are chosen because they help at *any* age, and each is followed by the real term ("…called a **semitone**"), so nobody is left with only the metaphor.
- Every simplification must stay true at the next depth (e.g. "a jump of 3 or 4 steps", never "a third is 4 steps").

### 3.1 What it is

Every musical object in the app is backed by a **Theory Box**: the Key pill, the Tempo pill, each Rainbow Lane, each Chord Stamp, each time-signature signpost, the Wobble slider, every fader, every effect knob. Tapping one opens an explanation in three depths. They are **depths, not ages**: a 9-year-old may jump straight to the math, and a 50-year-old professional may want the plain-words version first.

| Depth | Learning stage (§3.0) | Goal | Style |
|---|---|---|---|
| ✋ **Feel it** | Concrete / enactive | Get the *idea* by hearing and doing | ≤ 3 short sentences in plain language, a sound, an action. No symbols except + − × ÷ = and simple fractions. |
| 👀 **See the pattern** | Pictorial / iconic | Get the *rule* | A picture or animation, names, patterns, small tables, formulas in words. |
| 🧮 **Do the math** | Abstract / symbolic | Get the *why* | Real formulas (exponents, logarithms, modular arithmetic), exact ratios, cents, worked with the user's own numbers. |

**Live numbers rule**: the math always uses *the user's current values* (their tempo, their key, their note). Example: if the song is at 93 BPM, the Tempo Box says "one beat = 60 000 ÷ 93 ≈ 645 ms", not a generic 120 BPM example.

**Accuracy rule**: every number shown is computed by the app from the formula (never hand-typed), and every formula has an automated unit test (see §7.3). Text is reviewed by a music teacher and a math teacher before release.

### 3.2 The full Theory Box catalog

| # | Box | Where it appears | Core math idea |
|---|---|---|---|
| 1 | Pitch & frequency | Any key, any note | Hz = vibrations per second |
| 2 | Octave | Keyboard, octave buttons | ×2 frequency |
| 3 | Semitone & equal temperament | Lanes, transpose | 2^(1/12) |
| 4 | Intervals | Between any two notes | Frequency ratios, cents |
| 5 | Scales (major/minor) | Key pill, Rainbow Lanes | Step patterns summing to 12 |
| 6 | Modes | Key pill (Make/Pro) | Rotations of a pattern |
| 7 | Pentatonic & blues | Scale picker | Subsets of 12 |
| 8 | Chords: triads | Chord Stamps | Stacking thirds, 4:5:6 |
| 9 | Seventh & extended chords | Chord Stamps (Make/Pro) | 2³ third combinations |
| 10 | Inversions | Chord editor | Rotation; same notes, new order |
| 11 | Chord progressions & Roman numerals | Chord strip | Numbers relative to the key |
| 12 | Key | Key pill | "Home" note + scale |
| 13 | Circle of fifths | Key pill → circle | 7k mod 12 |
| 14 | Relative major/minor | Key pill | Same set, shifted by 3 |
| 15 | Transposition | Transpose dial, Remix | Add k (mod 12), × 2^(k/12) |
| 16 | Tempo / BPM | Tempo pill | 60 000 ÷ BPM ms |
| 17 | Time signatures | Signposts | Fractions |
| 18 | Note lengths | Melody jelly beans | 1, 1/2, 1/4, 1/8, 1/16; dotted ×3/2; triplets ×2/3 |
| 19 | Swing | Wobble slider | Ratio of long:short |
| 20 | Polyrhythm | Beat Grid (Pro: per-row lengths) | Least common multiple |
| 21 | Euclidean rhythms | 🎲 Dice "Even spread" mode | Spreading k hits over n steps |
| 22 | Waves & timbre | Synth oscillators | Harmonic series, 1/n |
| 23 | Loudness & decibels | Faders, meters | 20·log₁₀ |
| 24 | Panning | Seesaw knob | sin/cos constant power |
| 25 | Compression | Squeeze effects | Ratio math |
| 26 | Delay sync | Echo effects | Note length in ms |
| 27 | Reverb | Space effects | Decay time, reflections |
| 28 | Filters & EQ | Tone knobs | Cutoff Hz, dB per octave |
| 29 | Sample rate & Nyquist | Export, Sound Scissors | Max frequency = rate ÷ 2 |
| 30 | Bit depth | Export | ≈ 6 dB per bit |
| 31 | MIDI numbers | Pro note inspector | f = 440·2^((m−69)/12), 0–127 = 2⁷ values |
| 32 | Beats (detuning) & chorus | Chorus/unison | |f₁ − f₂| Hz |
| 33 | Time-stretch vs. pitch-shift | Remix, clip properties | Speed ratio ↔ semitones |
| 34 | Arpeggios | Arp Spinner | Order patterns, rate in note values |
| 35 | Cadences & tension | Chord strip (Pro) | Leading tone → tonic: 1 semitone |

### 3.3 Worked examples (exact content)

Below is the real text and math for the most important boxes. Numbers use A4 = 440 Hz (the ISO 16 standard pitch) and 12-tone equal temperament (12-TET) unless stated.

---

#### Box 5: 🟩 Scale: "C major"

**👀 See it:** a staircase of 7 colored steps going up from C to the next C. Big steps are 2 blocks wide, small steps 1 block wide.

**✋ Feel it**
> A scale is a **staircase of notes**. C major has 7 steps, then you are back at C, just higher!
> The steps go: **big, big, small, big, big, big, small.**
> Count the blocks: 2 + 2 + 1 + 2 + 2 + 2 + 1 = **12**. Every staircase in music fits inside 12 blocks!

**👀 See the pattern**
> On a piano there are **12 different notes** before the pattern repeats. The distance between two neighbor keys is a **semitone** (half step). A **whole step** is 2 semitones.
> Major scale pattern: **W W H W W W H** (W = whole, H = half).
> Start on any note and follow this pattern and you get that note's major scale; that's why there are **12 major scales**.
>
> | Step | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
> |---|---|---|---|---|---|---|---|---|
> | Note | C | D | E | F | G | A | B | C |
> | Semitones from C | 0 | 2 | 4 | 5 | 7 | 9 | 11 | 12 |

**🧮 Do the math**
> In 12-TET each semitone multiplies the frequency by the same number:
> $$r = 2^{1/12} \approx 1.059463$$
> so a note *n* semitones above a root *f₀* has frequency $f = f_0 \cdot 2^{n/12}$. With C4 ≈ 261.63 Hz:
>
> | Note | n | 12-TET frequency | Simple ("just") ratio | Just frequency | Difference (cents) |
> |---|---|---|---|---|---|
> | C4 | 0 | 261.63 Hz | 1/1 | 261.63 Hz | 0 |
> | D4 | 2 | 293.66 Hz | 9/8 | 294.33 Hz | −3.9 |
> | E4 | 4 | 329.63 Hz | 5/4 | 327.03 Hz | +13.7 |
> | F4 | 5 | 349.23 Hz | 4/3 | 348.83 Hz | +2.0 |
> | G4 | 7 | 392.00 Hz | 3/2 | 392.44 Hz | −2.0 |
> | A4 | 9 | 440.00 Hz | 5/3 | 436.04 Hz | +15.6 |
> | B4 | 11 | 493.88 Hz | 15/8 | 490.55 Hz | +11.7 |
> | C5 | 12 | 523.25 Hz | 2/1 | 523.25 Hz | 0 |
>
> A **cent** is 1/100 of a semitone: $\text{cents} = 1200 \cdot \log_2(f_2/f_1)$. Equal temperament makes every key sound equally good by slightly mistuning the "pure" ratios.

**👂 Hear it:** play the scale · toggle *Equal ↔ Just* to hear the difference on a held C–E chord · "Build your own staircase" (choose steps that add up to 12; the app plays your custom scale).

**Try it!** "Which step of the staircase is the small one before C comes back?" → B → C (1 semitone).

---

#### Box 4: 🟩 Interval: "Perfect fifth" (C → G)

**✋ Feel it**
> When you play C and G together, G wiggles **3 times** for every **2 times** C wiggles. Their wiggles line up again and again, so they sound **smooth and friendly** together.

**👀 See it:** two waves drawn on top of each other; every 2 cycles of the low wave, both waves meet at a glowing dot.

**👀 See the pattern**
> An **interval** is the distance between two notes. A perfect fifth is **7 semitones**. Simple number ratios sound smooth (consonant):
>
> | Interval | Semitones | Ratio | Feeling |
> |---|---|---|---|
> | Octave | 12 | 2 : 1 | "same note, higher" |
> | Perfect fifth | 7 | 3 : 2 | strong, open |
> | Perfect fourth | 5 | 4 : 3 | open |
> | Major third | 4 | 5 : 4 | happy, bright |
> | Minor third | 3 | 6 : 5 | sad, soft |
> | Tritone | 6 | ≈ 45 : 32 | tense, spooky |
> | Minor second | 1 | 16 : 15 | crunchy, clashing |
>
> Smaller numbers in the ratio → the waves line up more often → smoother sound.

**🧮 Do the math**
> In 12-TET the fifth is $2^{7/12} \approx 1.498307$, while the pure fifth is exactly $1.5$:
> $$1200 \cdot \log_2\!\left(\frac{1.5}{2^{7/12}}\right) \approx 1.955 \text{ cents}$$
> so the equal-tempered fifth is about **2 cents flat**, too small for most people to hear. With C4 at 261.63 Hz, the pure G would be 392.44 Hz; 12-TET gives 392.00 Hz. If both notes sound together, the "beat" rate between the 3rd harmonic of C (784.88 Hz) and the 2nd harmonic of G (784.00 Hz) is ≈ 0.88 Hz, a slow shimmer.

---

#### Box 8: 💗 Chord: "Major triad, stacking thirds"

**✋ Feel it**
> A chord is **3 or more notes played together**. To build one, **take a note, skip one, take one, skip one, take one** on the staircase: C (skip D) **E** (skip F) **G** → **C major**!

**👀 See it:** three blocks stacking like a tower: a tall block of 4 semitones (major third) with a shorter block of 3 semitones (minor third) on top.

**👀 See the pattern**
> The jump of "skip one" is called a **third**. There are two sizes: **major third = 4 semitones**, **minor third = 3 semitones**. Stack two thirds → a **triad**. Two slots × two choices = **2 × 2 = 4 kinds of triads**:
>
> | Bottom third + top third | Total span | Name | Example (from C) | Mood |
> |---|---|---|---|---|
> | 4 + 3 | 7 (a fifth) | **Major** | C – E – G | happy |
> | 3 + 4 | 7 (a fifth) | **Minor** | C – E♭ – G | sad |
> | 3 + 3 | 6 | **Diminished** | C – E♭ – G♭ | tense |
> | 4 + 4 | 8 | **Augmented** | C – E – G♯ | dreamy, unstable |
>
> Fun fact: augmented = 4 + 4 + 4 = 12 if you keep going, so it cuts the octave into **3 equal pieces**. Keep stacking minor thirds and 3 + 3 + 3 + 3 = 12 cuts it into **4 equal pieces** (the diminished seventh chord).

**🧮 Do the math**
> In just intonation the major triad's frequencies are in the ratio **4 : 5 : 6**: E/C = 5/4 (major third) and G/E = 6/5 (minor third), and multiplying them gives G/C = 5/4 × 6/5 = 6/4 = **3/2**, the perfect fifth. Stacking intervals **multiplies** ratios (and **adds** semitones, because $2^{a/12}\cdot 2^{b/12} = 2^{(a+b)/12}$).
> The minor triad is **10 : 12 : 15** (6/5 then 5/4, again totaling 3/2).
> Add a third third and there are $2^3 = 8$ combinations. Seven of them are seventh chords (the first five are the everyday ones); the eighth, 4+4+4, just lands back on the root:
>
> | Thirds | Name | Symbol (from C) | Semitones from root |
> |---|---|---|---|
> | 4+3+4 | Major seventh | Cmaj7 | 0 4 7 11 |
> | 4+3+3 | Dominant seventh | C7 | 0 4 7 10 |
> | 3+4+3 | Minor seventh | Cm7 | 0 3 7 10 |
> | 3+3+4 | Half-diminished | Cm7♭5 | 0 3 6 10 |
> | 3+3+3 | Diminished seventh | C°7 | 0 3 6 9 |
> | 3+4+4 | Minor-major seventh | Cm(maj7) | 0 3 7 11 |
> | 4+4+3 | Augmented-major seventh | C+maj7 | 0 4 8 11 |
> | 4+4+4 | (back to the root: 12) | not a new chord | 0 4 8 12 |

**👂 Hear it:** a "Third Builder": two big buttons "+3" and "+4" stack blocks on a tower and the chord plays after each press.

---

#### Box 16: 🟧 Tempo: "120 BPM"

**✋ Feel it**
> **BPM** means **beats per minute**: how many claps fit in one minute. 120 BPM = 120 claps in a minute = **2 claps every second**. Your heart beats around 70–100 times a minute when you rest. Tap the big heart to find the speed of *your* song!

**👀 See it:** a stopwatch with dots dropping on each beat; a counter fills up to 60 seconds.

**👀 See the pattern**
> Time for one beat = 60 seconds ÷ BPM.
> At **120 BPM**: 60 ÷ 120 = **0.5 s** per beat. A bar of 4 beats = 4 × 0.5 = **2 s**.
> Typical speeds: hip-hop ≈ 80–100, house ≈ 120–128, dubstep ≈ 140, drum & bass ≈ 170–175 BPM.
> **Tap the Beat** works backwards: it measures the time between your taps and computes BPM = 60 ÷ (seconds between taps).

**🧮 Do the math**
> $$t_{\text{beat}}\,[\text{ms}] = \frac{60\,000}{\text{BPM}}, \qquad t_{\text{note}} = t_{\text{beat}} \times 4 \times (\text{note fraction})$$
> (when the beat is a quarter note). At 120 BPM:
>
> | Note | Fraction of a whole note | Duration |
> |---|---|---|
> | Whole | 1 | 2000 ms |
> | Half | 1/2 | 1000 ms |
> | Quarter | 1/4 | 500 ms |
> | Dotted eighth | 3/16 | 375 ms |
> | Eighth | 1/8 | 250 ms |
> | Eighth triplet | 1/12 | 166.7 ms |
> | Sixteenth | 1/16 | 125 ms |
>
> These are exactly the delay times the Echo effects use when "Sync" is on. Tap tempo uses the **average** of the last 4–8 gaps to smooth out human wobble: $\text{BPM} = 60 / \bar{\Delta t}$.

---

#### Box 17: 🟧 Time signature: "4/4, 3/4 and 6/8"

**👀 See it:** each bar is a **pizza**. The bottom number says what size the slices are; the top number says how many slices are in the bar.

**✋ Feel it**
> **4/4** = 4 quarter-slices of pizza in every bar: ONE two three four.
> **3/4** = 3 quarter-slices: ONE two three, ONE two three: that's a **waltz**!

**👀 See the pattern**
> Top number = **how many beats** in a bar. Bottom number = **what kind of note gets one beat** (4 = quarter note, 8 = eighth note).
> Note lengths are fractions of a whole note: whole = 1, half = 1/2, quarter = 1/4, eighth = 1/8, sixteenth = 1/16.
> A bar of 4/4 must add up to 4/4 = 1: e.g. 1/2 + 1/4 + 1/8 + 1/8 = 1 ✔.
> **Dotted** notes are 1½ times as long: dotted quarter = 1/4 × 3/2 = **3/8**.

**🧮 Do the math**
> 3/4 and 6/8 are **equal fractions** (3/4 = 6/8), so their bars last exactly the same time, but they **feel different** because the beats are grouped differently:
>
> | Signature | Eighth notes in the bar | Grouping | Counted |
> |---|---|---|---|
> | 3/4 | 6 | 2 + 2 + 2 | **ONE**-and **two**-and **three**-and |
> | 6/8 | 6 | 3 + 3 | **ONE**-two-three **FOUR**-five-six |
>
> Lesson: in music the fraction tells you the *length*; the **grouping** tells you the *feel*. **Triplets** squeeze 3 notes into the time of 2, so each is 2/3 as long: an eighth-note triplet lasts 1/8 × 2/3 = **1/12** of a whole note.

**👂 Hear it:** the same 6 claps played as 3/4 then 6/8, with accents lighting up on the pizza.

---

#### Box 19: 🟧 Swing: "Wobble 66%"

**✋ Feel it**
> Swing makes straight notes **bounce**: long-short, long-short, like a skipping walk.

**👀 See the pattern**
> Without swing, two eighth notes share a beat 50% / 50%. With swing the first gets more time: at **66%** it is about **2 : 1** (long is twice the short). That's the classic **triplet swing** of jazz and shuffle.

**🧮 Do the math**
> Swing percentage $s$ = fraction of the beat-pair given to the first note. Ratio long:short = $s : (1-s)$. At 120 BPM, a beat is 500 ms: $s = 0.5$ → 250/250 ms; $s = 2/3$ → 333/167 ms (2:1); $s = 0.75$ → 375/125 ms (3:1, "dotted" swing).
> Note: FL Studio's swing knob uses its own 0–100% scale (0 = straight), so the Pro view shows both FL's knob value and the true long:short ratio.

---

#### Box 20: 🟧 Polyrhythm: "3 against 2"

**✋ Feel it**
> One drum plays **3** hits while another plays **2** hits in the same time. Say "**nice** cup of **tea**": hits land together on "nice"!

**👀 See the pattern / 🧮 Do the math**
> To fit both, split the time into the **least common multiple**: LCM(3, 2) = **6** slices.
> 3-pattern hits every 6/3 = 2 slices: **x . x . x .**
> 2-pattern hits every 6/2 = 3 slices: **x . . x . .**
> They meet only on slice 1. For 4 against 3: LCM = 12 slices. In the Beat Grid, Pro mode lets each row have its own number of steps; the app shows the LCM as the "meeting point" where both rows restart together.

---

#### Box 21: 🟧 Euclidean rhythm: "3 hits in 8 steps"

**✋ Feel it**
> Share 3 hits among 8 steps as evenly as you can, like sharing 3 cookies with 8 friends sitting in a circle.

**👀 See the pattern / 🧮 Do the math**
> The spacing uses the same idea as Euclid's algorithm for division. 8 ÷ 3 = 2 remainder 2, so the gaps are a mix of 3s and 2s: **3 + 3 + 2 = 8** → **x . . x . . x .**. This is the **tresillo**, heard in reggaeton, Afro-Cuban and pop music. 5 hits in 8 steps gives **x . x x . x x .** (the Cuban **cinquillo**). (Source: G. Toussaint, *The Euclidean Algorithm Generates Traditional Musical Rhythms*, 2005.)

---

#### Box 12–13: 🟪 Key & Circle of fifths

**👀 See it:** a big clock face with 12 notes. A bright arrow jumps around the clock by fifths, leaving a trail.

**✋ Feel it**
> The **key** is the song's **home**. In C major, C is home: songs love to end there.
> The **Circle of Fifths** is a clock of all 12 homes. Neighbors on the clock are **best friends**: they share almost all their notes, so songs can visit them easily.

**👀 See the pattern**
> Go clockwise by a **fifth** (7 semitones) each step: C → G → D → A → E → B → F♯ → C♯/D♭ → A♭ → E♭ → B♭ → F → C.
> Each step clockwise **adds one sharp** (G major has 1 ♯: F♯; D major has 2: F♯, C♯…). Each step counter-clockwise **adds one flat** (F major has 1 ♭: B♭).
> Neighbors share **6 of 7 notes**: C major and G major differ only by F vs F♯.

**🧮 Do the math**
> Number the notes C = 0, C♯ = 1, … B = 11. Moving by fifths is **clock arithmetic** (mod 12):
> $$\text{note}_k = (7k) \bmod 12$$
> k = 0…11 gives 0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5, which is **every note exactly once**. That works because 7 and 12 share no common factor (gcd(7, 12) = 1). Try a step of 6 instead: 0, 6, 0, 6… you're stuck on 2 notes, because gcd(6, 12) = 6.
> **The Pythagorean comma:** 12 *pure* fifths overshoot 7 octaves:
> $$\left(\tfrac{3}{2}\right)^{12} = \tfrac{531441}{4096} \approx 129.746 \quad\text{vs}\quad 2^7 = 128$$
> The ratio $\tfrac{531441}{524288} \approx 1.01364$ ≈ **23.46 cents**. Equal temperament spreads this error evenly by shrinking each fifth by 23.46 ÷ 12 ≈ **1.96 cents**, the same 2 cents we saw in the Perfect Fifth box. Everything connects.

**Relative minor (Box 14):** A minor uses exactly the same 7 notes as C major, starting 3 semitones lower (or 9 higher): (0 − 3) mod 12 = 9 = A. The circle shows minor keys in an inner ring.

---

#### Box 15: 🟪 Transposition: "Move my song up 2"

**✋ Feel it**
> Transposing is like moving your whole song **up or down the stairs together**. Every note moves the same number of steps, so the tune stays the same, just higher or lower.

**👀 See the pattern**
> Add the same number of semitones to every note. **+2**: C–E–G becomes D–F♯–A. The music clock wraps around after 12: G (7) + 7 = 14 → 14 − 12 = **2** = D.

**🧮 Do the math**
> $$n' = (n + k) \bmod 12, \qquad f' = f \cdot 2^{k/12}$$
> +12 semitones multiplies every frequency by exactly 2 (an octave), so the note name doesn't change.
> **Speed vs pitch:** if you speed audio up like a record player, pitch changes too: playing at speed ratio $s$ shifts pitch by $12\log_2 s$ semitones (2× speed → +12, "chipmunk"). The Remix room uses **time-stretching** to change speed *without* changing pitch, and **pitch-shifting** to change key *without* changing speed, then picks the smallest shift (between −6 and +6 semitones) to keep the sound natural.

---

#### Box 1–2: 🟦 Pitch, octaves and MIDI

> ✋ Sound is **air wiggling**. Fast wiggles = high notes, slow wiggles = low notes. **Hz** counts wiggles per second. The A above middle C wiggles **440 times every second**!
> 👀 Double the wiggles → the **same note, one octave higher**: A3 = 220 Hz, A4 = 440 Hz, A5 = 880 Hz. People hear roughly 20 Hz to 20 000 Hz (less as we get older).
> 🧮 MIDI numbers notes 0–127 (7 bits → $2^7 = 128$ values); middle C = 60, A4 = 69: $f(m) = 440 \cdot 2^{(m-69)/12}$ Hz → $f(60) \approx 261.63$ Hz. Velocity (how hard you hit) also uses 0–127.

---

#### Box 22: 🟦 Waves & timbre: "Why does a flute sound different from a violin?"

> ✋ Every sound is a **mix of a main wiggle and smaller, faster wiggles** called **harmonics**. Different instruments mix them differently, like different recipes with the same ingredients.
> 👀 Harmonics are whole-number multiples of the main frequency: f, 2f, 3f, 4f… For A = 110 Hz: 110, 220, 330, 440, 550 Hz…
> 🧮 Classic synth waves (Fourier series):
>
> | Wave | Harmonics present | Amplitude of harmonic *n* | Sound |
> |---|---|---|---|
> | Sine | only 1 | 1 | pure, flute-like |
> | Triangle | odd (1, 3, 5…) | 1/n² (alternating sign) | soft, hollow |
> | Square | odd (1, 3, 5…) | 1/n | hollow, clarinet-like, video game |
> | Sawtooth | all (1, 2, 3…) | 1/n | bright, buzzy, strings/brass |
>
> The **See it** tab adds harmonics one by one with sliders and the waveform morphs live.

---

#### Box 23: 🟨 Loudness & decibels

> ✋ The fader makes the sound **bigger or smaller**. If the buddy goes red, it's **too loud** and the sound gets crunchy, but the Safety Bubble catches it.
> 👀 Volume is measured in **decibels (dB)**. In digital music, **0 dB is the ceiling**; everything is below it (negative numbers). About **+6 dB = twice the wave height**; about **+10 dB sounds "twice as loud"** to our ears.
> 🧮 $\Delta L = 20\log_{10}(A_2/A_1)$ dB for amplitude, $10\log_{10}(P_2/P_1)$ for power. $20\log_{10}2 \approx 6.02$ dB. Decibels are logarithmic because our ears hear **ratios**, not differences, the same reason pitch uses $\log_2$.

#### Box 24: 🟨 Panning (the seesaw)

> ✋ Push the seesaw left and the sound walks to your left ear.
> 🧮 Constant-power pan law: with pan angle $\theta \in [0, \pi/2]$, left gain $= \cos\theta$, right gain $= \sin\theta$. Because $\cos^2\theta + \sin^2\theta = 1$, the total power stays the same. In the center each side is $\cos 45° \approx 0.707$, i.e. **−3 dB**.

#### Box 25: 🟨 Compression ("Squeeze")

> ✋ The squeezer turns down the loud bits so loud and quiet parts are closer together, like a hand gently holding a jumping ball.
> 👀 **Threshold** = where squeezing starts. **Ratio 4:1** = for every 4 dB the sound goes over, only 1 dB comes out.
> 🧮 Above threshold $T$: $L_{out} = T + (L_{in} - T)/R$. Example: $T = -20$ dB, $R = 4$, input $-12$ dB (8 dB over) → output $-20 + 8/4 = -18$ dB → **6 dB of gain reduction**.

#### Box 26: 🟨 Delay sync

> Echo time = the note-length table from the Tempo box, using your song's BPM. At 90 BPM, a 1/8 echo = 60 000 ÷ 90 ÷ 2 ≈ **333 ms**.

#### Box 29–30: 🟦 Sample rate & bit depth

> ✋ The computer takes **photos of the sound** very fast, 44 100 photos every second!
> 🧮 Nyquist–Shannon: a sample rate $f_s$ can capture frequencies up to $f_s/2$. 44.1 kHz → 22.05 kHz, just above human hearing (≈ 20 kHz). Each bit of depth adds ≈ **6.02 dB** of dynamic range: 16-bit ≈ 96 dB, 24-bit ≈ 144 dB.

#### Box 32: 🟦 Beats & chorus

> 🧮 Two notes at 440 Hz and 443 Hz "wobble" 443 − 440 = **3 times per second**. Chorus and unison-detune effects create lush sound by deliberately detuning copies a few cents apart: at 440 Hz, +10 cents ≈ 442.55 Hz → ≈ 2.5 Hz wobble.

#### Box 11: 💗 Chord progressions & Roman numerals

> ✋ Chords take turns, like friends passing a ball. A famous pass: **1 → 5 → 6 → 4**.
> 👀 Number chords by their step in the scale: in C major: I = C, ii = Dm, iii = Em, IV = F, V = G, vi = Am, vii° = B°. Capital = major, small = minor, ° = diminished. **I–V–vi–IV** in C is C–G–Am–F; in G it's G–D–Em–C. Same numbers, new key!
> 🧮 Roman numerals are **relative** coordinates: chord root = (key root + scale-degree offset) mod 12 with offsets {0, 2, 4, 5, 7, 9, 11}. Transposing a song changes only the key root; the numerals stay the same, which is why producers think in numbers.

### 3.4 Theory Box interaction rules

1. **Never blocks music**: opening a box never stops playback; sounds in "Hear it" duck the song by 12 dB while they play.
2. **One tap opens, one tap closes.** Swipe the card down to dismiss.
3. **Always actionable**: every box ends with a "Use it" button (e.g., the Chord box: "Stamp this chord"; the Key box: "Change my song to G major").
4. **Remembered level**: the chosen depth persists per user. A parent or teacher can set which tab opens first on a young learner's profile; the other tabs stay reachable.
5. **Theory Trail** ⭐: boxes the user opened are collected in a "Theory Sticker Book" with gentle progress (no streak pressure, no punishments).
6. **Glow-on-relevance**: in Play mode, at most **one** box at a time pulses extra-bright when it is relevant (e.g., after the user stamps their first chord, the Chord box pulses once). Never more than one hint per minute.

---

## 4. Plugin and instrument catalog

### 4.1 How plugins are organized: the Plugin Zoo

Plugins are grouped by **what they do**, written as plain verbs anyone understands, with no jargon. Each "habitat" has a color, a mascot animal and a one-line description. Every plugin shows **3 big macro knobs** in Play/Make (64 pt) and its full panel on the back of the card (Pro).

| Habitat | Plain-words label | Mascot | Contains |
|---|---|---|---|
| 🎹 **Make Sound** | "Things that play notes" | Parrot | Synths, samplers, drum machines, instrument libraries |
| 🎛 **Tone** | "Make it brighter or darker" | Owl | EQ, filters |
| 🤏 **Squeeze** | "Make it punchier and even" | Python | Compressor, limiter, gate, transient, multiband |
| 🏔 **Space** | "Make it echo" | Bat | Reverb, delay |
| 🔥 **Crunch** | "Make it fuzzy and crunchy" | Dragon | Distortion, saturation, bitcrusher, waveshaper |
| 🌊 **Wiggle** | "Make it swirl and wobble" | Jellyfish | Chorus, flanger, phaser, tremolo, vibrato, auto-pan, ring mod, frequency shifter |
| ⏱ **Pitch & Time** | "Make it higher, lower, faster, glitchier" | Kangaroo | Pitch shift, pitch correction, formant, vocoder, time effects, glitch, tape stop |
| ↔ **Wide** | "Make it big and wide" | Eagle | Stereo width, imager, Haas |
| ✨ **Finish** | "Make the whole song shine" | Peacock | Mastering chain, maximizer, loudness meter |
| 🔧 **Helpers** | "Grown-up tools" | Beaver | Utilities, routing, analyzers, controllers, modular |
| 🎬 **Visuals** | "Make a video" | Chameleon | Visualizer, video player |

Discovery features: search by plain words ("make my voice sound like a robot"), **"Try on"** (tap a plugin on a selected track to hear it for 8 bars before adding), favorites, and "Recipes" (pre-made chains like "Lo-fi tape", "Radio voice", "Stadium drums").

### 4.2 Synthesizers

| 22 Studio plugin | Type / synthesis | Starter knobs | FL Studio equivalent(s) |
|---|---|---|---|
| **Bloop Basic** | Subtractive / virtual analog (3 osc, filter, 2 env, LFO) | Fat · Bright · Bouncy | 3x Osc, MiniSynth, Toxic Biohazard |
| **Wave Painter** | Wavetable (draw your own waves with a finger) | Shape · Morph · Bright | Harmor, Sytrus (custom waveforms), FLEX |
| **FM Fizz** | FM / phase modulation (6 operators) | Bell · Metal · Sparkle | Sytrus |
| **Rainbow Additive** | Additive & resynthesis (drop any sound in to resynthesize it) | Harmonics · Blur · Color | Harmor, Harmless, Morphine |
| **Grain Garden** | Granular | Size · Spray · Freeze | Fruity Granulizer |
| **Pluck & Bow** | Physical modeling (Karplus-Strong strings, bowed, blown) | Material · Hit · Ring | Plucked!, Sakura |
| **Bass Buddy** | Monophonic acid / analog bass with slide & accent | Squelch · Slide · Grit | Transistor Bass, BooBass |
| **Super Saw Stack** | Detuned-unison supersaw | Width · Detune · Shine | Sytrus/Harmor presets, GMS |
| **Pad Cloud** | Layered pad/ambient synth | Dream · Motion · Air | GMS, Harmor pads, FLEX |
| **Chip Chirp** | 8-bit / chiptune (pulse width, noise, arps) | Retro · Arp · Noise | 3x Osc + BeepMap |
| **Speak & Sing** | Speech / formant synthesis | Vowel · Robot · Pitch | Fruity Speech, Vocodex |
| **Organ Grinder** | Drawbar tonewheel + combo organ + rotary | Drawbars · Spin · Growl | FL Keys organ presets, 3x Osc |
| **Modular Playground** | Visual modular patching (connect blocks with cables) | (user-defined) | Patcher, Sytrus matrix |
| **Image to Sound** ⭐ | Turn a drawing into a spectrum sound | Speed · Pitch · Blur | BeepMap |

### 4.3 Drum machines & beat tools

| 22 Studio plugin | What it is | FL equivalent |
|---|---|---|
| **Pad Party** | 16-pad finger-drum sampler with kits, layers and velocity zones | FPC |
| **Drum Builder** | Synthesized drums: build kicks, snares, hats from tone + noise + punch | Fruity DrumSynth Live, Drumaxx |
| **Classic Boxes** | Analog-modeled 808-, 909-, 707- and LinnDrum-*style* kits (original sounds, no trademarked names in UI) | FPC kits / Drumaxx presets |
| **Loop Chopper** | Slices loops into pads (beat or transient detection) | Slicex, Fruity Slicer |
| **Beat Brain** | Pattern generator: genre, density, complexity sliders, Euclidean mode | Riff Machine (drums), Randomizer |
| **Fill Maker** ⭐ | One tap adds a drum fill at the end of a section | n/a |
| **808 Sub** | Tuned sub-bass kick with glide, auto-tuned to song key | 3x Osc/Transistor Bass presets, FL 808 kits |

### 4.4 Samplers

| 22 Studio plugin | What it is | FL equivalent |
|---|---|---|
| **Sample Spinner** | Basic sampler: play any sound across the keyboard | Channel Sampler, Fruity Sampler |
| **Multisample Studio** | Zones, round-robins, velocity layers, articulations, keyswitches | DirectWave |
| **Vocal Chopper** | Chops vocals into playable syllables, auto-formant | Slicex + Edison |
| **Grain Sampler** | Granular sampler (stretch, freeze, scatter) | Fruity Granulizer |
| **Auto-Sampler** ⭐ | Records any hardware/plugin note by note into a multisample instrument | n/a |
| **Hum-to-Instrument** ⭐ | Hum or sing a melody; it becomes notes on any instrument | Edison convert-to-score |

### 4.5 Effects (complete list)

| Habitat | 22 Studio effect | What it does (plain words) | Starter knobs | FL Studio equivalent(s) |
|---|---|---|---|---|
| Tone | **Tone Owl EQ** (7-band parametric + dynamic mode ⭐) | "Turn up or down the high, middle and low parts of a sound" | Low · Mid · High | Fruity Parametric EQ 2, Fruity 7-Band EQ, mixer 3-band EQ |
| Tone | **Filter Friend** | "Close the curtain on high or low sounds" | Cutoff · Resonance · Sweep | Fruity Love Philter, Fruity Filter, Fruity Free Filter |
| Tone | **Wah Wah** | "Make it talk 'wah'" | Speed · Depth · Vowel | Love Philter / envelope presets |
| Squeeze | **Squeezer** (compressor) | "Make loud and quiet closer together" | Squeeze · Punch · Volume | Fruity Compressor, Fruity Limiter (comp mode) |
| Squeeze | **Multiband Squeezer** | "Squeeze bass, middle and treble separately" | Low · Mid · High | Fruity Multiband Compressor, Maximus |
| Squeeze | **Ceiling** (limiter) | "Never let it get louder than the ceiling" | Loud · Ceiling · Release | Fruity Limiter, Maximus |
| Squeeze | **Door** (gate / expander) | "Shut off the quiet noise between sounds" | Threshold · Hold · Release | Fruity Limiter (gate/noise gate) |
| Squeeze | **Punch & Tail** (transient shaper) | "More click at the start, more or less tail at the end" | Attack · Sustain · Mix | Transient Processor |
| Squeeze | **Ducky** (sidechain ducker) ⭐ one-tap | "When the kick hits, everyone ducks" | Amount · Speed · Shape | Fruity Limiter sidechain, Peak Controller, Gross Beat |
| Squeeze | **De-Hiss / De-Ess** ⭐ | "Soften sharp 'sss' sounds" | Amount · Frequency · Listen | (no dedicated FL plugin; EQ/Maximus workaround) |
| Space | **Cave** (algorithmic reverb) | "Put the sound in a room, hall or cave" | Size · Bright · Wet | Fruity Reeverb 2, Luxeverb |
| Space | **Real Rooms** (convolution reverb) | "Use the echo of a real place" | Room · Distance · Wet | Fruity Convolver |
| Space | **Echo Echo** (tempo-synced delay: stereo, ping-pong, tape, filter) | "Repeat the sound like shouting in a canyon" | Time · Repeats · Wet | Fruity Delay 3, Fruity Delay Bank, Multiband Delay |
| Space | **Shimmer** | "Echoes that rise up like angels" | Height · Size · Wet | Luxeverb shimmer presets, Delay Bank + Pitch Shifter |
| Crunch | **Fuzz Dragon** (overdrive/distortion) | "Make it fuzzy like a guitar amp" | Drive · Tone · Mix | Fruity Blood Overdrive, Fruity Fast Dist, Distructor, Hardcore |
| Crunch | **Warm Tape** (saturation) | "Make it warm like an old tape" | Warmth · Wobble · Hiss | Soundgoodizer, Distructor, Vintage effects |
| Crunch | **Bit Muncher** (bitcrusher/downsampler) | "Make it sound like a retro video game" | Bits · Rate · Mix | Fruity Squeeze |
| Crunch | **Shape Shifter** (waveshaper) | "Bend the wave into new shapes" | Curve · Drive · Mix | Fruity WaveShaper |
| Crunch | **Amp Box** (guitar/bass amp + cabinet sim) | "Plug into a big amp" | Gain · Tone · Cabinet | Hardcore |
| Wiggle | **Choir Chorus** | "Make one sound like many" | Depth · Speed · Mix | Fruity Chorus, Vintage Chorus |
| Wiggle | **Jet Flanger** | "Whoosh like a jet plane" | Depth · Speed · Feedback | Fruity Flanger, Fruity Flangus |
| Wiggle | **Swirl Phaser** | "Swirly underwater sweep" | Stages · Speed · Feedback | Fruity Phaser, Vintage Phaser |
| Wiggle | **Tremble** (tremolo) | "Volume goes wobble-wobble" | Speed · Depth · Shape | Gross Beat volume, Fruity PanOMatic |
| Wiggle | **Vibrato** | "Pitch goes wobble-wobble" | Speed · Depth · Delay | Vintage Chorus (vibrato mode) |
| Wiggle | **Auto-Pan** | "Sound walks ear to ear" | Speed · Width · Shape | Fruity PanOMatic |
| Wiggle | **Ring Bell** (ring modulator) ⭐ | "Turn it into a robot bell" | Freq · Mix · Shape | No dedicated FL plugin (built by hand with Patcher + Formula Controller) |
| Wiggle | **Freq Shifter** | "Slide every frequency up or down" | Shift · Feedback · Mix | Frequency Shifter |
| Pitch & Time | **Tune Buddy** (real-time pitch correction + harmonies) | "Make singing in tune, or robotic" | Robot · Key-lock · Harmony | Pitcher |
| Pitch & Time | **Pitch Painter** (graphical pitch editor) | "Drag sung notes to fix them" | (editor) | Newtone |
| Pitch & Time | **Pitch Shifter / Formant** | "Chipmunk or monster voice" | Pitch · Formant · Mix | Pitch Shifter, Vocodex formant |
| Pitch & Time | **Robot Voice** (vocoder) | "Make a synth talk" | Bands · Robot · Mix | Vocodex, Fruity Vocoder |
| Pitch & Time | **Time Bender** (gate/stutter/reverse/half-time per beat) | "Chop, stutter and rewind in time with the beat" | Pattern · Mix · Speed | Gross Beat |
| Pitch & Time | **Glitch Box** | "Glitchy video-game stutters" | Chaos · Size · Mix | Effector, Gross Beat |
| Pitch & Time | **Tape Stop** | "Slow down like the power went out" | Speed · Curve · Trigger | Gross Beat presets |
| Pitch & Time | **Half-Time** ⭐ | "Make it feel twice as slow" | Amount · Mix · Smooth | Gross Beat presets |
| Wide | **Wide Eagle** (stereo width/imager) | "Make it wider or narrower" | Width · Bass mono · Mix | Fruity Stereo Enhancer, Fruity Stereo Shaper |
| Wide | **Haas Spread** | "Spread a sound left and right with a tiny delay" | Delay · Side · Mix | Stereo Enhancer |
| Finish | **Shine** (AI mastering assistant) | "Make the whole song ready to share" | Style · Loud · Bright | FL Cloud Mastering, Maximus |
| Finish | **Maximizer** | "Loud and clear without breaking" | Loud · Ceiling · Character | Maximus, Soundgoodizer |
| Finish | **Loudness Meter** (LUFS/true peak) ⭐ | "How loud is my song compared to the radio?" | (meter) | Wave Candy (partial) |
| Helpers | **Balance / Gain / Mute / Phase** | Utility | | Fruity Balance, Fruity Mute 2 |
| Helpers | **Send / Splitter** | Route a signal to another track; split by frequency | | Fruity Send, Frequency Splitter |
| Helpers | **Spectrum / Scope / Tuner** | See the sound; tune a guitar | | Wave Candy, Fruity Spectroman, Fruity dB Meter |
| Helpers | **Formula Box** | Control anything with a math formula (with its own Theory Box) | | Fruity Formula Controller |
| Helpers | **Followers** (envelope, peak, key, X-Y) | Make one thing move another | | Envelope / Peak / Keyboard / X-Y Controllers |
| Helpers | **Modular Playground** | Build your own effect chains in parallel | | Patcher |
| Helpers | **Notebook** | Write lyrics and notes inside the song | | Fruity Notebook 2 |
| Helpers | **MIDI Out / MIDI FX** (arpeggiator, chord, scale-lock, velocity, random) | Send/modify MIDI | | MIDI Out, channel arpeggiator |
| Visuals | **Movie Maker** | Audio-reactive videos (Bloop dance, spectrum, falling notes, lyrics) | | ZGameEditor Visualizer |
| Visuals | **Video Player** | Put a video in the song to score it | | Fruity Video Player 2 |

> Third-party plugins: VST2, VST3, AU (macOS) and CLAP. Each third-party plugin gets a generic card with 3 auto-picked macro knobs (most-used parameters, learnable) so it still feels like a toy.
> Rows marked ⭐ have no one-to-one FL Studio plugin; their FL column names the closest workaround.

### 4.6 Instruments (sound library)

Every instrument is a "toy" with a family color/shape, a face, three macros, and **articulations as big buttons** (e.g., Violin: Long · Short · Plucked · Tremolo). All melodic instruments respect Rainbow Lanes and have their own Theory Box (range, how they make sound, which wave/harmonics dominate).

| Family | Instruments | Key articulations / options | Theory hook |
|---|---|---|---|
| 🔴 **Drums** | Acoustic kits (rock, jazz, brushes), electronic (808-, 909-, 707-style), trap, lo-fi, house, techno, DnB breaks, Afrobeats, reggaeton, Latin, world kits, orchestral (timpani, bass drum, cymbals) | Velocity layers, round-robin, choke groups (open/closed hat), flams, rolls | Rhythm, subdivision, swing |
| 🟣 **Bass** | Electric (finger, pick, slap, fretless), upright (pizz, arco), synth bass (acid, Reese, wobble, FM, sub), 808 sub | Slides, mutes, harmonics, glide time | Octaves, root notes, low-frequency physics |
| 🟡 **Piano & Keys** | Grand, upright, felt/soft, toy piano, electric piano (tine and reed types), clavinet, harpsichord, celesta, organs (tonewheel, church pipe, combo), accordion, harmonium | Sustain pedal, soft pedal, release noise, rotary speed | Chords, voicings, inversions |
| 🟠 **Guitar** | Acoustic steel, nylon/classical, 12-string, electric clean/crunch/lead, jazz archtop, ukulele, banjo, mandolin, pedal steel | **Strum** (up/down), power chords, palm-mute, harmonics, slides, hammer-on | Strum timing, chord shapes, string harmonics |
| 🔵 **Synth** | Leads, pads, plucks, arps, basses, keys, brass-synth, FX, risers/downlifters, chiptune | Glide, unison, arpeggiator, MPE | Waves & harmonics, filters, envelopes |
| 🩷 **Strings** | Violin, viola, cello, double bass (solo + section), full ensemble, harp, pizzicato ensemble | Long (sustain), short (spiccato/staccato), pizzicato, tremolo, legato, marcato, col legno | Section voicing, ranges |
| 🟤 **Brass** | Trumpet, cornet, flugelhorn, French horn, trombone, bass trombone, tuba, euphonium, brass section, stabs | Long, short, sfz, fall, rip, muted (harmon, straight) | Harmonic series (valves choose different series) |
| 🟢 **Woodwinds** | Flute, piccolo, alto flute, clarinet, bass clarinet, oboe, cor anglais, bassoon, saxophones (soprano, alto, tenor, baritone), recorder, pan flute, ocarina | Legato, staccato, flutter, breath noise | Open vs closed pipes (clarinet ≈ odd harmonics) |
| 🩵 **Percussion** | Tuned: marimba, xylophone, vibraphone, glockenspiel, tubular bells, steel pan, kalimba, handbells, timpani · Untuned: congas, bongos, djembe, cajón, tabla, taiko, timbales, shaker, tambourine, cowbell, claves, guiro, triangle, woodblock, clap stacks, foley | Rolls, mallet hardness, hand positions | Polyrhythm, world rhythms (tresillo, clave) |
| 🔷 **Vocals** | Choirs (aahs/oohs, children's choir), vocal chops and one-shots, adlibs, beatbox, whistles, **record your own voice**, vocal synth (sing lyrics you type, using licensed, consented voice models only), talkbox/vocoder | Vowel select, breath, formant, harmonies | Formants, vowels as filters |
| 🌍 **World & folk** (extra) | Sitar, tanpura, koto, shamisen, guzheng, erhu, oud, bouzouki, balalaika, bagpipes, tin whistle, harmonica, didgeridoo, duduk, gamelan, hang/handpan | Drones, bends, ornaments | Non-Western scales (maqam, raga, pentatonic systems), microtones |
| 🎬 **Cinematic & FX** | Risers, impacts, whooshes, drones, braams, textures, nature/foley | Length synced to bars | Tension & release |

**Content budget**: ~25 GB full library at studio quality; the "Starter Pack" is ≤ 1.5 GB, with the rest streamed or downloaded per family.

---

## 5. Remix workflow

### 5.1 Goal

**Any loop or track → a fitting, playable remix in ≤ 5 taps, with zero settings.** Pro users can open every automatic decision and change it.

### 5.2 The Remix room layout

```
┌───────────────────────────────────────────────────────────────────────┐
│  🥣 MIXING BOWL (drop zone, 400×240pt, dashed glowing border)           │
│     "Drop a loop or a song here!"   [📁 Files] [🧰 Sounds] [🎤 Record]    │
├───────────────────────────────────────────────────────────────────────┤
│  FIT STRIP:  ♥ 92 → 120 BPM  ✔     🔑 F minor → G minor (+2)  ✔   [↺]  │
├───────────────────────────────────────────────────────────────────────┤
│  LAYER CAKE (stems, each a colored layer, 88pt tall)                   │
│  🔷 Vocals   ▓▓▓▓▓▓▓▓▓▓▓▓▓  [👁 on] [🔊━━●━] [✨ FX]                    │
│  🔴 Drums    ▓▓▓▓▓▓▓▓▓▓▓▓▓  [👁 on] [🔊━━●━] [🔁 Swap]                  │
│  🟣 Bass     ▓▓▓▓▓▓▓▓▓▓▓▓▓  [👁 off]                                    │
│  🟡 Music    ▓▓▓▓▓▓▓▓▓▓▓▓▓  [👁 on]                                     │
│  ➕ Add my own layer (any toy, pattern or loop)                          │
├───────────────────────────────────────────────────────────────────────┤
│  [🎲 SHAKE IT! (variations)]          [🚂 Add to Song]  [🎉 Share]       │
└───────────────────────────────────────────────────────────────────────┘
```

### 5.3 The flow, tap by tap

| # | User action | Taps | What the app does automatically |
|---|---|---|---|
| 1 | Tap **🌀 Remix** in the dock | 1 | Opens the Remix room with the Mixing Bowl glowing |
| 2 | **Drag** a loop/song into the bowl (from Sounds, Files, another app, or the Song Train). Alternatively tap 🎤 to record 4 bars. | 1 (drag) | Bloop "stirs" the bowl (2–8 s progress animation) while the app: ① detects tempo, downbeat and bars, ② detects key, ③ separates stems, ④ time-stretches and pitch-shifts to fit the project, ⑤ lays stems as a Layer Cake, ⑥ starts playing it looped, in sync with the song |
| 3 | *(optional)* Tap 👁 on any layer to switch it on/off; drag the 🔊 slider | 0–n | Instant; muted layers stay available |
| 4 | Tap **🎲 SHAKE IT!** | 1 | Generates 3 variation cards (each previewable, each different); they play on tap |
| 5 | Tap the variation you like | 1 | Applies it (undoable, with "Shake again" and "More like this") |
| 6 | Tap **🚂 Add to Song** (or **🎉 Share**) | 1 | Places the remix as clips on the Song Train at the playhead / exports |

**Minimum path = 5 actions** (Remix → drag → Shake → pick → Add). Fastest path with defaults = **3** (Remix → drag → Add).

### 5.4 What "auto-fit" does (precise behavior)

| Step | Behavior | Edge-case rules |
|---|---|---|
| **Tempo detection** | Onset-strength envelope + autocorrelation/tempogram; downbeat tracking finds bar 1 | Half/double ambiguity: from candidates {T/2, T, 2T}, pick the one that minimizes $\lvert\log_2(T_{project}/T_{candidate})\rvert$, so a 60-BPM loop going into a 120-BPM song is read as 120, not stretched 2× |
| **Key detection** | Chroma profile correlated with major/minor key templates (Krumhansl–Kessler profiles) | If confidence < 60%, show "Not sure about the key, does this sound right?" with 2 options to tap |
| **Project empty?** | Project adopts the loop's tempo and key (nothing is stretched) | |
| **Time-stretch** | Ratio $= T_{project}/T_{loop}$; transient-preserving mode for drums stem, formant-preserving for vocals, polyphonic mode for music | If ratio < 0.67 or > 1.5, offer "Half-time / double-time" instead, which sounds more natural |
| **Key match** | Choose shift $k \in \{-6,…,+5\}$ with $(\text{loop root} + k) \bmod 12 = \text{song root}$; relative major/minor counts as a match (shift 0) | Drums/unpitched stems are never pitch-shifted; vocals keep formants |
| **Stem separation** | 4 stems (vocals, drums, bass, music) in Play/Make; 6 in Pro (+ guitar, piano). On-device neural separation model (e.g., a Demucs-family model, MIT-licensed), cloud fallback for slow devices | Stems are cached; original kept as a hidden "Full" layer for A/B |
| **Grid alignment** | First detected downbeat is placed on bar 1; loop length rounded to 1, 2, 4 or 8 bars | "Nudge" handles in Pro |
| **Loudness** | Each stem gain-matched to −18 LUFS short-term; Safety Bubble on master | |

The **Fit Strip** shows every decision as a Theory Box chip ("92 → 120 BPM" opens the Time-stretch box: "We made it 120 ÷ 92 ≈ 1.30× faster without changing its pitch"). Tapping ↺ reverts to original tempo/key.

### 5.5 One-click variations (🎲 SHAKE IT!)

Each shake picks 3 different recipes from this list (seeded, so "Shake again" never repeats the same 3 recipes in a row):

| Recipe | What happens (musically) |
|---|---|
| **Chop & Flip** | Slices the music stem into 16 pieces and re-orders them in a new pattern |
| **Half-Time Mood** | Drums play at half speed feel, bass follows, vocals stay |
| **Double-Time Energy** | Hi-hats double, drums switch to a faster pattern |
| **Drum Swap** | Replaces the drum stem with a generated pattern from another genre (trap, house, lo-fi, Afrobeats, DnB) |
| **New Chords** | Re-harmonizes: same melody, new chord progression (e.g., vi–IV–I–V) played by a new instrument |
| **Key Change** | Moves the remix up a whole step for the last chorus ("truck driver's gear change") |
| **Stutter Vocal** | Repeats vocal syllables in rhythm (Vocal Chopper) |
| **Filter Build** | Low-pass sweep + riser + snare roll over 8 bars into a drop |
| **Drop It** | Removes everything except bass and drums for 4 bars, then slams back |
| **Lo-fi** | Warm Tape + Bit Muncher + vinyl crackle + slight detune |
| **Reverse Swell** | Reversed reverb tails before each phrase |
| **Instrument Swap** | Replays the extracted melody (audio→MIDI) on another instrument (e.g., piano → strings) |

Every variation is built from normal objects (clips, patterns, effects, automation), so it is fully editable in every room afterwards. Nothing is a black box.

### 5.6 Remix rights and safety

- Royalty-free loops from the Treasure Chest are cleared for any use, and a ✅ badge shows it.
- User-imported commercial songs get a "🎧 For practice and fun" badge: remixes can be saved and played privately, but **Release** (distribution) is blocked and **Share** warns that the user may need permission from the rights holder. This protects children from accidental copyright problems.
- Exports embed metadata listing sources used.

---

## 6. Design principles

Each principle has a **rule** you can test and a **metric**.

| # | Principle | Concrete rule | Metric (target) |
|---|---|---|---|
| 1 | **Sound in one second** | App opens onto a playing Starter Song or an empty Beat Grid where the first tap makes a sound | Launch → first sound < 1 s (warm start); first beat made by a new 7-year-old < 30 s in usability tests |
| 2 | **Every touch makes sound or motion** | No dead controls: every tap gets audio, visual, and (on supported devices) haptic feedback within 1 frame of the input event | Touch-to-sound latency < 20 ms on tablet, < 10 ms round-trip on desktop with low-latency drivers |
| 3 | **No wrong notes, no lost work** | Rainbow Lanes on by default; unlimited undo; autosave on every change; deleted items go to **Lost & Found** for 30 days; Rewind Ribbon history | Zero data-loss bugs; 0 confirmation dialogs except "delete project" |
| 4 | **Big, friendly, findable** | Touch targets ≥ 64 pt in Play (Apple HIG minimum is 44 pt, Material is 48 dp, so we go well above), ≥ 8 pt spacing; any feature reachable in ≤ 3 taps from its room or via search | Mis-tap rate < 3% (measured) |
| 5 | **Sound before pictures, pictures before numbers** | Starter layer shows icons + 1–3 words; numbers appear only on request or in Pro | Starter UI text passes plain-language review (everyday vocabulary, ≤ 12 words per sentence) |
| 6 | **Explain on demand, never interrupt** | Theory Boxes open only when tapped; max 1 hint pulse per minute; no modal tutorials | Hint dismissal rate tracked; tutorial skippable at every step |
| 7 | **Same engine, three views** | Play/Make/Pro are views on one project model; nothing a beginner makes needs to be rebuilt | 100% round-trip fidelity Play ↔ Pro (automated test) |
| 8 | **Advanced is one gesture away** | Long-press → Pop to Pro; gear-flip; ⋯ More; search | Every FL parity feature reachable from Play mode in ≤ 2 gestures + search |
| 9 | **Color + shape + label** | Never encode meaning by color alone; contrast ≥ 4.5:1 for text (WCAG 2.2 AA), ≥ 3:1 for UI graphics | Passes WCAG 2.2 AA audit; color-blind simulation review |
| 10 | **Forgiving by design** | Safety Bubble limiter on master; gentle quantize (50% strength) by default; "Wait, what did I just play?" captures unrecorded ideas; Fix-it Fairy suggests repairs | No clipping in exported files unless the user disables protections in Pro |
| 11 | **Playful, not noisy** | Max one celebratory animation at a time; UI sounds ≤ −18 dB vs music; Calm theme and Reduce Motion | Parent/teacher survey: "too distracting" < 10% |
| 12 | **Honest math** | All Theory Box numbers computed from formulas and unit-tested; reviewed by educators | 0 known factual errors at release |
| 13 | **Safe for young users** | Child profiles: no ads, no public sharing or chat, no data sale; parent gate for Share/Release and purchases; compliant with COPPA (US), GDPR-K / UK Age Appropriate Design Code | Legal review sign-off before launch |
| 14 | **Pro-grade underneath** | 64-bit float mix engine, sample-accurate automation, plugin delay compensation, multicore, up to 192 kHz | Null tests vs reference renders; CPU benchmarks vs FL on same projects |
| 15 | **Delight is earned** | Celebrations happen when the user *creates* (first beat, first song, first export), never for just opening the app; no streaks, no loot boxes | Retention via creation, not compulsion |
| 16 | **Professional look, plain words** | Studio-grade visuals (§2.0); real producer terms, each with a plain explanation one click away; words follow the tone rules in §3.0; no age labels in the UI | Mixed-age usability panel: "felt talked down to" < 5% and "looks like a real studio" ≥ 80% |
| 17 | **A path for every goal** | Every goal has its own research-based step list (§8); steps can be skipped or reordered, never locked | Share of new users who export a finished track in their first week; step drop-off per goal |

---

## 7. Appendices

### 7.1 Requirements coverage checklist

| Requirement from the brief | Where covered |
|---|---|
| Step sequencer | §1.1, §1.2, §2.7 Beat room |
| Piano roll | §1.1, §1.3, §2.7 Melody room |
| Pattern / clip system | §1.1 Idea Cards, §1.4, Jam Board |
| Mixer with channel racks | §1.1 Toy Box + Mix Desk, §1.5, §2.7 |
| Automation clips | §1.1 Magic Lines, §1.6 |
| Sample editor | §1.1 Sound Scissors, §1.7, §2.7 |
| Loop browser | §1.1 Treasure Chest, §2.7 Sounds room |
| Song view | §1.1 Song Train, §1.4, §2.7 |
| Clip view | §1.1 Jam Board, §2.7 Jam room |
| MIDI | §1.9 |
| Audio & video export | §1.1 Share Party + Movie Maker, §4.5 Visuals |
| Theory boxes with theory + math (scale, chord, tempo, key) | §3.3 Boxes 5, 8, 16–17, 12–13, 15 + 25 more |
| Synths, drum machines, samplers, all effects listed | §4.2–§4.5 |
| All instrument families | §4.6 |
| Remix in a few taps | §5.3 (5 taps; 3 minimum) |
| Game-like feel, concrete design | §2 (sizes, hex colors, fonts, motion specs) |
| Advanced options hidden but reachable | §2.9 |

### 7.2 Theory Box data model

```json
{
  "id": "chord.triad.major",
  "category": "chords",
  "color": "#FF7AC8",
  "title": { "feel": "Bright chord", "see": "Major triad", "math": "Major triad (4:5:6)" },
  "bindings": ["chordStamp", "chordStrip", "noteSelection.isMajorTriad"],
  "levels": {
    "feel":    { "text": "Take a note, skip one, take one, skip one, take one!", "visual": "tower-3" },
    "see":     { "text": "Major third (4) + minor third (3) = 7 semitones", "table": "triad-types" },
    "math":    { "math": ["\\frac{E}{C}=\\frac54", "\\frac{G}{E}=\\frac65", "\\frac54\\cdot\\frac65=\\frac32"] }
  },
  "live": { "root": "$song.key.root", "freqs": "fn:triadFrequencies(root, [0,4,7])" },
  "hearIt": [{ "label": "Play it", "action": "playChord", "args": { "intervals": [0, 4, 7] } }],
  "tryIt": { "prompt": "Build a minor triad", "answer": [3, 4] },
  "useIt": { "label": "Stamp this chord", "action": "stampChord" },
  "related": ["interval.majorThird", "chord.triad.minor", "chord.seventh"]
}
```

### 7.3 Math verification (examples of automated tests)

| Test | Expected |
|---|---|
| `freq(midi=69)` | 440.000 Hz |
| `freq(midi=60)` | 261.626 Hz (±0.001) |
| `cents(3/2, 2^(7/12))` | 1.955 (±0.001) |
| `pythagoreanComma()` | 23.460 cents (±0.001) |
| `circleOfFifths()` | [0,7,2,9,4,11,6,1,8,3,10,5] |
| `beatMs(120)` | 500 |
| `noteMs(bpm=120, frac=1/12)` | 166.667 |
| `euclid(3,8)` | [1,0,0,1,0,0,1,0] |
| `euclid(5,8)` | [1,0,1,1,0,1,1,0] |
| `compress(in=-12, T=-20, R=4)` | −18 dB |
| `panGains(center)` | [0.7071, 0.7071] (−3.01 dB) |
| `bitDepthDR(16)` | ≈ 96.3 dB |

### 7.4 Risks & open questions (critical review)

| Risk | Why it matters | Mitigation |
|---|---|---|
| **Scope**: full FL parity is enormous (FL has 25+ years of development) | Shipping everything at once is unrealistic | Phase it: **v1** = Beat/Melody/Song/Mix/Sounds + 12 core plugins + Theory Boxes + Remix; **v2** = Sound Scissors Pro, Pitch Painter, Jam Board, MPE; **v3** = full Pro parity & plugin hosting on all platforms |
| **Plugin hosting on iPad/Android** | VST/CLAP are desktop formats; iPadOS hosts AUv3 only; Android has no standard plugin format | Desktop: VST3/AU/CLAP. iPad: AUv3. Android: built-in plugins only |
| **Stem separation quality & speed on tablets** | Neural models are heavy | On-device for short loops (≤ 30 s), cloud for full songs (adult accounts / with parent consent) |
| **FL project import** | `.flp` is proprietary and undocumented | Best-effort import + DAWproject/MIDI/stems as official interchange |
| **Plain-language accuracy** | Simplification can become wrong ("a third is always 4") | Three-depth text reviewed by educators; Feel-it text says "a jump" and never contradicts the Do-the-math text |
| **Trademarks** | "808/909", "Auto-Tune" (registered trademark of Antares), FL plugin names | UI uses original names (e.g. **"Tune Buddy"**, never "Auto-Tune"); "-style" wording for drum machines; FL names only in internal docs and Pro "Coming from FL?" help |
| **Voice synthesis ethics** | Cloning voices without consent | Only licensed, consented voice models; user's own voice requires explicit opt-in |

### 7.5 References

1. Image-Line, *FL Studio Online Reference Manual* (Channel Rack, Piano Roll, Playlist, Mixer, Edison, plugins, Performance Mode, export): image-line.com/fl-studio-learning/fl-studio-online-manual/
2. ISO 16:1975, *Acoustics: Standard tuning frequency (A4 = 440 Hz)*.
3. MIDI Manufacturers Association / MIDI Association, *MIDI 1.0 Detailed Specification* (note numbers 0–127, middle C = 60) and *MIDI 2.0* specifications.
4. Shannon, C. E., "Communication in the Presence of Noise", *Proc. IRE*, 1949 (sampling theorem).
5. Toussaint, G., "The Euclidean Algorithm Generates Traditional Musical Rhythms", *Proc. BRIDGES*, 2005.
6. Krumhansl, C. L., *Cognitive Foundations of Musical Pitch*, Oxford University Press, 1990 (key profiles).
7. Benson, D. J., *Music: A Mathematical Offering*, Cambridge University Press, 2006 (temperaments, Pythagorean comma, Fourier series of waveforms).
8. Apple, *Human Interface Guidelines*, "Layout": 44 × 44 pt minimum hit target; Google, *Material Design*, "Accessibility": 48 × 48 dp.
9. W3C, *WCAG 2.2* (1.4.3 Contrast, 1.4.11 Non-text Contrast, 2.5.8 Target Size).
10. Défossez, A. et al., *Hybrid Demucs / Demucs v4* music source separation (Meta AI, MIT license), github.com/facebookresearch/demucs.
11. Bitwig & PreSonus, *DAWproject* open exchange format (2023), github.com/bitwig/dawproject.
12. US FTC, *Children's Online Privacy Protection Rule (COPPA)*; UK ICO, *Age Appropriate Design Code*.
13. Bruner, J. S., *The Process of Education*, Harvard University Press, 1960; *Toward a Theory of Instruction*, 1966 (spiral curriculum; enactive, iconic and symbolic modes).
14. Wood, D., Bruner, J. S. & Ross, G., "The Role of Tutoring in Problem Solving", *Journal of Child Psychology and Psychiatry*, 1976 (scaffolding); Vygotsky, L. S., *Mind in Society*, 1978 (zone of proximal development).
15. Sweller, J., "Cognitive Load During Problem Solving", *Cognitive Science*, 1988; Sweller, J. & Cooper, G., "The Use of Worked Examples…", *Cognition and Instruction*, 1985; Mayer, R. E., *Multimedia Learning*, 2nd ed., Cambridge University Press, 2009.
16. Roediger, H. L. & Karpicke, J. D., "Test-Enhanced Learning", *Psychological Science*, 2006; Cepeda, N. J. et al., "Distributed Practice in Verbal Recall Tasks", *Psychological Bulletin*, 2006.
17. Kapur, M., "Productive Failure", *Cognition and Instruction*, 2008.
18. Papert, S., *Mindstorms: Children, Computers, and Powerful Ideas*, Basic Books, 1980.
19. Deci, E. L. & Ryan, R. M., "The 'What' and 'Why' of Goal Pursuits", *Psychological Inquiry*, 2000.
20. Knowles, M. S., *The Modern Practice of Adult Education*, 1980.
21. Gordon, E. E., *Learning Sequences in Music: A Contemporary Music Learning Theory* (audiation); Choksy, L., *The Kodály Method*; Orff, C. & Keetman, G., *Music for Children (Orff-Schulwerk)*.
22. CAST, *Universal Design for Learning Guidelines* version 3.0, 2024.

---

## 8. Guided production pipelines

### 8.1 How the pipelines were built

Each goal's steps come from published producer guides and interviews (sources in §8.4). Two findings shaped the design.

1. **There is no single correct order.** The general stages are songwriting → arranging → recording → editing → mixing → mastering, but they overlap (Waves, "The 6 Stages of Music Production"; EDMProd, "Production Pyramid"). So the Production Path is a *suggested* order: every step can be opened at any time.
2. **Famous producers disagree with each other, and sometimes with themselves.** The app does not claim one "real" method. Where sources disagree, the step text says so and offers the other route (see §8.3).

### 8.2 The seven goals

Tempo ranges are typical, not rules. "Workspace" is the tab a step opens; "card" is the theory card it shows.

| Goal | Default | Steps (workspace · card) | Main research points |
|---|---|---|---|
| **Rap beat (trap)** | 140 BPM, A minor | Setup (setup · tempo) › Melody (melody · scale) › Drums (beat · groove) › 808 (beat · bass808) › Arrange (song · bars) › Vocal space (mix · space) › Export (export · level) | About 140 BPM in 4/4 with a half-time feel; the 808 is the focal point and plays the roots; hi-hats in 1/8, with 1/16 or triplet rolls at phrase ends; drop the 808 for the first bars of a verse; light saturation lets the 808 cut through on small speakers (Native Instruments; EDMProd) |
| **Drill** | 144 BPM, A minor | Setup › Dark melody › Drums › Sliding 808 › Arrange › Vocal space › Export | 140–150 BPM, half-time; sliding 808s; off-beat kicks; triplet, skipping hi-hats; dark minor melodies (eMastered; Beats to Rap On) |
| **House** | 124 BPM, A minor, 20 % swing | Setup › Groove (beat · four-on-the-floor) › Bassline (beat · bass) › Chords & hook (melody · chord) › Arrange (song · bars) › Mix › Master | Kick on every beat, clap on 2 and 4, off-beat hats; sections of 8/16/32 bars (16 bars ≈ 30 s at 128 BPM); DJ intro adds an element every 8 bars; breakdown removes the drums (Mixed In Key; Computer Music) |
| **Melodic EDM (Avicii-style)** | 128 BPM, C major | Setup › Hook (melody · scale) › Chords (melody · chord) › Sound design (sounds · harmonics) › Drums & bass (beat · groove) › Arrange › Mix › Master | Hook written first on piano, simple enough to sing; layered piano + saw leads; drums come later (MusicRadar); some breakdowns start from chords instead (Native Instruments, "Levels") |
| **Pop dance with a singer (Guetta-style)** | 124 BPM, C major | Song idea (melody · chord) › Singer key (setup · key) › Vocal (mix · space) › Production (beat · groove) › Arrange › Mix › Master | Song first: lyrics, vocal, piano or guitar, then dance production (Billboard interview); sometimes drums first, then a hook (Sound on Sound); key chosen for the singer's range; vocal clarity at about 2–5 kHz (Sage Audio; iZotope) |
| **Hardstyle / Hardcore** | 150 BPM, A minor (hardcore 160–200) | Setup › Kick (beat · harmonics) › Lead (melody · scale) › Arrange › Mix › Master | Hardstyle about 150 BPM (sources say 145–160); kick chain distortion → EQ → distortion, tuned to the key; structure Intro › Mid-intro › Break › Climax › Mid-outro › Outro (Native Instruments; eMastered; Wikipedia) |
| **Remix** | 124 BPM, A minor | Get parts (remix) › Tempo & key (remix · remix fitting) › New chords (melody · chord) › Drums & bass (beat · groove) › Arrange › Mix & master › Release | Start from stems or an acapella (remix contests provide them); confirm detected tempo and key by ear (detectors can read half or double tempo); the vocal is the anchor; change at least two big things; extreme time-stretching damages vocals; clear the rights before release (EDMProd; Produce Like A Pro; Native Instruments; Antares) |

**Rules for beats made for vocalists** (rap beat, drill, pop goals): keep hi-hats and claps lower than you think, since they fight the voice; give instruments different registers and pan them away from the center; leave about 6 dB of headroom and no master limiter on a beat sent to an artist; deliver WAV, stems and a tagged MP3 (Reverb; iZotope; MasteringBox; Sound on Sound).

### 8.3 Where the sources disagree (shown to the user, not hidden)

| Question | Source A | Source B | What the app does |
|---|---|---|---|
| Avicii: melody first or chords first? | Melody first, sketched in FL's step sequencer and piano roll (MusicRadar) | Chords first in the "Levels" breakdown (Native Instruments) | The Hook step comes first; the Chords step says "starting from chords works too" |
| David Guetta: vocal first or beat first? | Lyrics, vocal and piano first, production after (Billboard) | Drums first, then the hook (Sound on Sound) | The Song idea step lists both routes; the steps can be reordered |
| Hardstyle tempo | 150–160 BPM (Native Instruments) | 145–150 BPM (eMastered); early hardstyle about 140 | Default 150, range shown as a range |
| Hardcore / frenchcore tempo | Mainstream hardcore 160–180 | Frenchcore about 200 (sources vary) | "Set 170 BPM" action, range 160–200 shown |
| Trap and drill: melody first? | No source gives a fixed order | | Melody first is **our** suggestion, labelled as such in the step |

### 8.4 The Remix path in detail (built and playable in the mockup)

Every step has its own screen with working audio. The demo vocal is synthesized (a sawtooth voice through three formant filters), so no real singer or copyrighted recording is involved.

| Step | Screen | What the user does | What it teaches (theory card) |
|---|---|---|---|
| 1. Get parts | Song library, upload box, stem list with waveforms | Pick one of 8 demo songs or upload a file (§8.4.2), play the original, choose **Keep** or **Replace** for each stem (vocal, drums, bass, music), mute and solo | Stems add up to the song; song − instrumental ≈ acapella; AI separation when stems are missing |
| 2. Tempo & key | Tempo card and key card | Confirm the detected tempo against half and double (Night Drive: 46 / **92** / 184); pick a normal or half-time vocal grid; compare **time-stretch** with **speed change**; move the key −3 to +3 semitones, with formant correction on or off | Stretch ratio = (project BPM ÷ grid) ÷ song BPM, with a quality badge: clean (0.85–1.17), noticeable (0.7–1.41), extreme above that. Speed change moves pitch by 12·log₂(ratio) semitones. A key shift multiplies frequency by 2^(s/12). Without formant correction the voice changes character |
| 3. New chords | 5 presets and a 7 × 4 chord grid | Try a preset or set each bar's chord; pick a chord sound (piano, stabs, pluck, supersaw, pad, bell, organ) | **Fit score** for each bar = (time on chord notes + ½ × time on other key notes) ÷ time sung. Original i–VI–III–VII scores 97 %, i–iv–i–v 83 %, i–iv–VI–v 79 %, VI–VII–i–i 64 %, VI–III–VII–i 61 % |
| 4. Drums & bass | 8 genres, a drum grid you can edit, 6 bass styles | Original groove, house, Afro house, melodic EDM, trap and drill (half-time), lo-fi, hardstyle; "Suggest a remix" | **Remix meter**: tempo, key, chords, chord sound, drums, bass. Green from 2 changes, following the "change at least two big things" advice |
| 5. Arrange | Timeline: 8 sections × 4 parts | Click a section to set 4, 8 or 16 bars; click blocks to switch parts on or off; play the whole track | Builds play a snare roll plus a high-pass sweep; each drop starts with a crash; bars → seconds at the current tempo |
| 6. Mix & master | 4 bus faders and master, sidechain, vocal reverb, limiter, live peak meter, A/B | Balance the mix, switch on sidechain pumping, compare with the original | Ducking depth in dB = 20·log₁₀(gain); kick period = 60 000 ÷ BPM ms |
| 7. Release | Rights checklist, credit, render | Tick both permissions (master and composition) and the credit; type an artist name; **render the full arrangement to a WAV file** (44.1 kHz, 16-bit stereo, offline rendering; notes are created just in time in 1-second chunks, so a 2-minute track renders in seconds, and the file is scaled down if its peak passes −1 dBFS) | Two rights in every song; release only with both. Not legal advice |

#### 8.4.1 Song library

Eight original demo songs ship with the app, each written for this project and free to remix. Each one has a synthesized vocal, its own key, tempo, chords, groove and chord sound, so every step of the Remix path behaves differently from song to song. Commercial songs are not bundled: their master and composition rights belong to labels and publishers (see step 7).

| Song | Style | BPM | Key | Original chords |
|---|---|---|---|---|
| Night Drive | Boom-bap · moody | 92 | B♭ minor | i–VI–III–VII |
| Paper Lanterns | House · bright | 120 | F major | I–V–vi–IV |
| Northbound | Melodic EDM · epic | 128 | A minor | VI–VII–i–i |
| Cold Harbour | Trap · dark | 140 | C minor | i–iv–VI–v |
| Kite Season | Lo-fi pop · warm | 100 | G major | I–vi–IV–V |
| Amber Signal | Afro house · hypnotic | 124 | D minor | i–VII–VI–VII |
| Velvet Static | R&B · late night | 86 | E♭ major | IV–V–iii–vi |
| Midnight Orchard | Hardstyle · euphoric | 150 | E minor | VI–VII–i–v |

All tasks, tempo choices (half / detected / double), key names and chord fit scores are computed from the loaded song, not hard-coded.

#### 8.4.2 Upload your own song

The upload box (step 1) takes WAV, MP3, M4A, OGG or FLAC, by drag-and-drop or by clicking. Up to six files can be dropped together: a full song, an acapella, an instrumental or separate stems. **The files never leave the browser**: everything below runs locally in JavaScript, with no server and no AI model.

| Stage | Method | Notes |
|---|---|---|
| Decode | Web Audio `decodeAudioData` | Any format the browser can decode |
| Role of each file | File name keywords (acapella, vocal, instrumental, drums, bass…) | One click cycles the role if the guess is wrong |
| Tempo | Spectral-flux onset envelope → autocorrelation weighted towards 120 BPM → comb-filter refinement (±3 %, 0.05 BPM steps) | ×½ / ×1 / ×2 buttons fix the classic half/double-tempo error |
| Beat phase and downbeat | Low-band onsets (<150 Hz), half-beat check against hi-hat lock, then chroma and bass-spectrum novelty to find beat 1 | Slider and ±1 beat to adjust; Preview plays the region with a click |
| Key | Chromagram + Krumhansl–Kessler profiles, Pearson correlation | Minor/Major toggle jumps to the **relative** key, the most common confusion |
| Region | The busiest 4 bars by default | Overview bars show where it is |
| Stem split (one full song) | Median-filter harmonic/percussive separation (HPSS, Fitzgerald 2010) with soft Wiener masks; vocal = centre-panned harmonic energy 180 Hz–7 kHz; bass = harmonic energy below ~150 Hz; music = the rest | Uploaded acapella / instrumental / stems are used as they are, which sounds much cleaner |
| Chords | Per-bar pitch-class weights from the vocal, best-fitting triad of the key | Feeds the fit score in step 3 |
| Tempo and key changes | WSOLA time-stretch (40 ms frames, ±12 ms search), then a playback-rate change for pitch, or both together in tape mode | Tested: pitch held to the hertz, exact length, level unchanged |

Stated limits: the split is spectral, not AI, so expect bleed (reverb and synth leads can land in the vocal; a mono file sends all mid-range harmonic sound to the vocal). Key detection can still choose the relative key or a neighbour key; tempo can come out halved or doubled (one click to fix). Formant correction applies to the demo vocals only, not to uploaded audio. Only the uploaded 4-bar region is used as a loop. A Demucs-class separator (§7.5, ref. 10) and an élastique-class stretcher remain the production upgrade path.

### 8.5 Sources

General workflow
- Waves, "The 6 Stages of Music Production": waves.com
- EDMProd, "The Production Pyramid": edmprod.com/production-pyramid
- ICMP, music production guides: icmp.ac.uk

Remix
- EDMProd, "How to Remix a Song": edmprod.com/how-to-remix-a-song
- Produce Like A Pro, "How to Remix a Song": producelikeapro.com/blog/how-to-remix-a-song
- Native Instruments blog, "How to remix a song": blog.native-instruments.com/remix-a-song
- Beats to Rap On, "How to remix a song": beatstorapon.com/blog/how-to-remix-a-song
- Antares, "The Complete Guide to Remixing": antarestech.com/blog/the-complete-guide-to-remixing

Avicii and melodic EDM
- MusicRadar, "How to write melodies like Avicii": musicradar.com/how-to/avicii-melodies
- MusicRadar, "Country-style EDM": musicradar.com/how-to/country-style-edm
- Native Instruments blog, "EDM chord progressions": native-instruments.com/en/blog
- EDMProd, "Piano-driven chord and melody": edmprod.com

Trap and drill
- Native Instruments blog, "How to make a trap beat": native-instruments.com/en/blog
- EDMProd, "How to make trap music": edmprod.com/how-to-make-trap-music
- eMastered, "How to make a drill beat": emastered.com/blog/how-to-make-a-drill-beat
- Beats to Rap On, "How to make a drill beat": beatstorapon.com/blog/how-to-make-a-drill-beat-bpm-808s-drums

House arrangement
- Mixed In Key / Captain Plugins wiki, "How to arrange a dance music track": mixedinkey.com/captain-plugins/wiki/how-to-arrange-a-dance-music-track
- Learn How To Produce Music, arrangement guides: learnhowtoproducemusic.com
- *Computer Music* magazine, arrangement features (via PressReader)

Hardstyle and hardcore
- Native Instruments blog, "Hardstyle music": native-instruments.com/en/blog
- eMastered, "How to make hardstyle": emastered.com/blog/how-to-make-hardstyle
- Wikipedia, "Hardstyle", "Frenchcore", "Mainstream hardcore"

David Guetta
- *Sound on Sound*, David Guetta interview: soundonsound.com/people/david-guetta
- *Billboard*, David Guetta songwriting interview
- *DJ Mag* and EDM.com interviews

Beats for vocalists
- Reverb, "What you're getting wrong when mixing hip-hop beats": reverb.com/news
- iZotope, "How to write better song arrangements around vocals": izotope.com/en/learn
- MasteringBox, "Producing beats for rappers": masteringbox.com/learn
- *Sound on Sound*, "Making space" (mixing)
- Sage Audio, "How to make space for vocals": sageaudio.com/articles

---

## 9. Languages, first-run guidance and hosting

### 9.1 English and French

- **Every visible string is translated:** labels, steps and tasks of all seven goals, genres, the theory cards (feel / see / math) and aria labels. The source holds English; a French dictionary covers every string. A test runs every goal, step, workspace, theory card and depth in French and fails on any string without a translation (currently 0 missing; the dictionary holds 815 strings).
- **Choosing the language:** French is picked automatically when the browser language starts with `fr`. Otherwise the app opens in English. The EN / FR switch in the top bar (also on the welcome screen) changes it at once and remembers it.
- **French conventions:**
  - The app says *tu*, like most French creator tools.
  - Decimals use a comma (0,96; 44,1 kHz).
  - A thin no-break space goes before : ; ? % (French typography).
- **Note names: a deliberate split.**
  - Key names use solfège ("Si♭ mineur", "Do majeur"), because that is what French beginners learn at school.
  - Chord symbols (Am, B♭m, F♯) and the compact grid letters stay in letter notation. French urban and electronic producers use letters, and so do their tools.
  - The scale cards give the mapping (A = La, B = Si, C = Do…).
  - Acoustics lines keep scientific pitch notation (A4 = 440 Hz), because the French octave numbering differs (La3 = 440 Hz).

- **Production terms stay in English.** French producers, tutorials and DAWs use the English jargon, so a literal translation reads as wrong. Kept in English: *Drums, Kick, Snare, Hi-hat, Clap, Shaker, 808 slides, Rolling, Off-beat, Build-up, Drop, Pad, Bell, Organ, Pluck, Supersaw, Step sequencer, steps, Preview, Producer tag, Limiter, Reverb, Sidechain, headroom, peak, meter, Stems, Drums & bass, Mix & master, Release, acapella*. Explanations, navigation and everyday musical words stay in French (Voix, Basse, Musique, Couplet, Refrain, Tonalité, Mesure, Pistes, Accords).

### 9.2 Knowing what to do at once

| Element | What it does |
|---|---|
| **Welcome screen** (first visit, and again from the **?** button) | Language choice. Four plain rules: follow the steps; do what the guide says; listen as you go; learn while you make. Choice of a 4-tip tour or skipping it |
| **Tour** (4 tips) | A spotlight on the step bar, then the workspace, the guide panel and the top bar, each with one sentence on what it is for |
| **"Do this now" card** (top of the guide panel) | The first unfinished task of the step, a hint on where to click and, when possible, a button that does it ("Load demo parts", "Play original", "Sidechain on", "Render WAV"…). "Mark as done" ticks tasks that need no click. When everything is done, it points to the next-step button |
| **Self-ticking tasks** (Remix path) | Tasks tick themselves from what the user really did, not from clicks on the list. Examples: playing the original; picking 92 BPM; a clean stretch ratio; a key move of 2 semitones or less with formants on; a chord fit of 75 % or more in every bar after trying chords; at least 2 changes on the remix meter; an intro without vocal; a build before a drop; a break without drums or bass; the vocal fader at the top; sidechain on; A/B done; both permissions ticked; an artist name; a rendered WAV |
| **Leaving the guide** | "Exit guide" in the guide panel header switches to Free mode at any time; Guided/Free in the top bar switches back. Esc closes the welcome screen and the tour |
| **Track complete card** | When the last step is done the "Do this now" card is replaced by a summary with two buttons: **Leave the guide** (Free mode, all workspaces open) and **Remix another song** (back to step 1 with nothing loaded). It only says the WAV was rendered if it really was |

This follows worked-example and guidance-fading research (§3): first a concrete next action with a "do it" button, then a hint only, then free mode.

### 9.3 Hosting

The app is static: there is no server code. `tools/build_app.py` turns `mockup/Main.dc.html` into `app/index.html`. It runs on a 120-line runtime (`app/runtime.js`) with Preact 10 (MIT), and the repository includes a Docker + nginx + Caddy setup. Steps, security headers and a prompt for an assistant that operates the server are in [DEPLOY.md](../DEPLOY.md).

---

## 10. The working studio (current version)

Sections 1 to 9 describe the full vision and the first mockup. This section describes what the app in `app/` really does. Where they differ, this section wins.

### 10.1 Same workflow as FL Studio

| FL Studio | 22 Studio | Source for the behaviour |
|---|---|---|
| Browser: preview on click, drag into the project | Browser with 6 tabs (Songs first), one search box, favourites, + button | [Browser](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/browser.htm) |
| Channel Rack: steps, mute, pan, volume, mixer track, swing, fill each 2/4/8 | Same, plus velocity graph. A channel with longer or pitched notes shows a small piano roll | [Channel Rack](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/channelrack.htm) |
| Piano roll: draw, paint, delete, mute, slice, select, stamps, ghost notes, tools menu | Same tools and shortcuts, plus scale lock and a melody generator | [Shortcuts](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/basics_shortcuts.htm) |
| Playlist: pattern, audio and automation clips, any clip on any track, make unique, slip | Same | [Playlist](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/playlist.htm) |
| Sample dropped on the Channel Rack = sampler channel; on the Playlist = audio clip | Same. Files from the computer too | [Audio clips](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/playlist_audioclip.htm) |
| Tempo automation | Tempo zones on the Playlist: slow, climb, fast. Audio, notes, delays, clock, WAV and MIDI export follow one tempo map ([10.5](#105-several-tempos-in-one-song)) | [Forum: tempo and audio clips](https://forum.image-line.com/viewtopic.php?p=1226496) |
| Mixer: inserts, effect slots, sends, routing, sidechain | Master + 16 tracks, free number of slots, sends, routing with loop protection, scheduled sidechain ducker | [Mixer](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/mixer.htm), [routing](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/mixer_iorouting.htm) |
| PAT / SONG, F5, F6, F7, F9, typing keyboard | Same keys, plus named window tabs. In the Piano roll, Space and the Listen button always play the current pattern | [Shortcuts](https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/basics_shortcuts.htm) |

### 10.2 How it is built

- One project object, saved as JSON. Steps are ordinary notes, so the rack and the Piano roll can never disagree. Time is counted in ticks: 96 per beat, 24 per step, 384 per bar.
- One engine (`js/engine.js`) plays live and renders offline, so the export is what you hear.
- Undo keeps whole-project snapshots (80 levels).
- The preset families (virtual analog, FM, formant voice) and the rendered instruments are levelled to the same loudness (ITU-R BS.1770). Each song's mixer balance was set by measuring every track in LUFS; hooks land between −9 LUFS (hardcore) and −14 LUFS (lo-fi) with peaks under −1 dBFS.

### 10.3 Limits, stated plainly

- **No VST plugins.** A web page cannot load them.
- **No commercial songs.** They cannot be bundled legally. Users import their own copies.
- **All sounds are synthesised in code.** They are usable, not a replacement for recorded libraries; importing your own samples is the way to go further.
- **The stem split is signal processing** (harmonic/percussive separation, centre extraction, low band), not a trained model. Expect bleed. Up to 8 minutes per song.
- **Tempo, key and downbeat detection are estimates.** The song window lets you correct them.
- **Time signature is 4/4.** Not yet: other signatures, audio warping by markers, comping of takes, collaboration.
- **Export is WAV and MIDI**, not MP3.
- Recording and MIDI keyboards need https.

### 10.4 The remix path (12 chapters)

Built from a three-part video course on remixing. Every idea shown there exists as a working tool, not only as a text. In the guide each task has one button that does it, "Show me where", a box to tick by hand, "Read aloud" when the browser has a voice for the language, a small picture, and a theory card (Feel, See, Math).

| Idea from the course | Tool in 22 Studio | Where |
|---|---|---|
| Check that the song will not be blocked before working | Voice + drums test file, steps, honest rights text | Remix tools → Will it be blocked? |
| Keep only the voice | 4-stem split, other layers put to sleep | Guide 1 |
| Metronome, start of the chorus on a bar line, unknown tempo | Audio editor → Tempo: two flags, "N bars between them", clicks, line up. Stems move together | Clip menu → Audio editor |
| "This clip lasts 8 bars", stretch with the pitch kept | This clip lasts… | Clip menu |
| Tone, semitone, sharp, flat, major, minor | Theory card, dictionary, notes spelled correctly inside each key | Guide 3 |
| Turn one note into another (F → C) by counting semitones and setting the pitch in cents | Change the pitch: click the key you want, the steps are numbered. For the whole song or one clip, −12 to +12 semitones, fine tuning in cents | Double-click an audio clip, clip menu, key menu, Remix tools, Guide 3 |
| Work on the white keys, come back at the end | White keys trick, Back to the real key. Drums and noises are not moved | Key menu |
| Work on the best moment of the voice | Best moment finder, or set by hand | Remix tools |
| Chords: take one, skip one; top notes one octave up; other lowest note | Chord maker | Piano roll → Tools, Remix tools |
| Try other chords without losing the first ones | Keep this one, try another; Make unique | Chord maker, clip menu |
| Improvise several tunes, copy the best to another instrument | New try (empty), Give these notes to another instrument | Channel menu |
| Bass = lowest note of each chord | Bass from the chords | Remix tools |
| Take a lonely kick out of the song | Kick finder, drag the cut out of the editor | Audio editor → Find the kick |
| Low cut at 200 Hz on a drum loop | Remove its lows; Clean tab | Clip menu, audio editor |
| One mixer track per sound, named | Ctrl+L | Everywhere |
| Volumes from most to least important | Levels, step by step ("Up to here") and measured starting levels | Remix tools |
| Drop first, then break, build-up, intro | One button per part, in its place, replaceable | Guide 8 |
| Glue clips, radio sound for the drums of the break | Ctrl+G, ready-made effect sounds, Muffled | Playlist, effect windows |
| Risers, falls, impact, reversed sounds | Wind up / down, Big boom; Play it backwards | Ruler menu, audio editor |
| 4 beats of silence and a small fill | 4 beats of silence before the drop | Ruler menu, Remix tools |
| Automation of volume, filter, reverb, delay, pan | Make it move: 8 movements; any knob by right-click | Remix tools |
| Reverse reverb before the voice, tail after it | Breath in before, Breath out after | Clip menu |
| Second half, with changes, then outro, about 3 minutes | Repeat, One-click remix (96 bars), Outro | Remix tools, guide 11 |

How the less obvious ones work:

- **Reverse reverb.** The clip is rendered dry, its first audible moment is found, up to 0.5 s is sent to a 100 % wet reverb, the result is reversed, levelled and placed so that it ends on that moment.
- **Kick finder.** Low-band onsets that are followed by nothing for at least 90 ms and carry little energy above 1.2 kHz, cut at the real attack.
- **Movements.** An automation clip marked `back` gives the control its normal value again when it ends.
- **Starting levels.** Each mixer track is rendered alone at the drop and measured in LUFS, then set relative to the kick. It is a starting point, not a mix.

One point differs from the course on purpose. It suggests that an unofficial remix is fine as long as it earns nothing. [SoundCloud](https://help.soundcloud.com/hc/en-us/articles/115003446427) asks for the permission of the rights holders in any case, so the app says so.

### 10.5 Several tempos in one song

Use case: a hardstyle remix of a 94 BPM song. The voice stays at 94 in the breaks, the song climbs from 94 to 150, the drop runs at 150.

| What | How |
|---|---|
| Choose the parts | "Slow and fast parts" window: pick a colour (blue slow, orange climb, red fast) and paint blocks of 2, 4 or 8 bars. Each block shows how loud the voice is there |
| Ready-made shape | Break, climb, drop, twice, scaled to the length of the song |
| On the Playlist | Tempo lane under the ruler. Drag an edge to move a change, click to open the window |
| Each sound in the fast parts | Faster (94 → 150 is ×1.6), Half (75 = 150 ÷ 2, only ×0.8) or Silent. Clips are cut at the borders and restored when the choice is undone |
| Where to open it | Guide, Remix tools, right-click on the BPM or the ruler, click on the tempo lane |

- **Tempo map.** `P.tempo` is a list of zones. `P.bpm` is the main (fast) tempo, also used by pattern mode. A climb is a straight line over the bars, so its duration has an exact formula: `t = 60 · beats ÷ (b − a) · ln(b ÷ a)`.
- **Audio.** In a zone at the clip's own tempo the original samples play, untouched. Each steady tempo and each climb has its own stretched version; the pieces are joined with a 12 ms crossfade.
- **Stretcher.** Hits are detected and locked: they are copied 1:1 at their exact time and only the sound between them is stretched. Measured on a kick, clap and strings loop at ×0.63 to ×1.25: hits within 1 ms, before this change up to 31 ms.
- **Limits.** Half speed gets through half as many words, so after a fast part the voice resumes where the song would have been. Audio without a known tempo is not stretched and keeps its own time. A very long climb on a whole mix can sound slightly rough; stems sound better.
