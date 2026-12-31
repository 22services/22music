# 22 Studio

A music studio (DAW) that runs in the browser, in English and French. It works the way FL Studio works (Browser, Channel Rack, Piano roll, Playlist, Mixer, plugins, on one shared project) with its own look, its own sounds and a guide that explains the theory in plain words.

| Window | What it does |
|---|---|
| **Browser** (F8) | Songs, sounds, instruments, patterns, effects and your own files. Click to listen, drag to use, search everything |
| **Channel Rack** (F6) | Steps, velocity, swing, fill, mute, solo. Drop a sample or a file to add a channel, or on a channel's name to replace its sound |
| **Piano roll** (F7) | Draw, paint, slice, slides, chord stamps, scale lock, ghost notes, quantize, strum, arpeggiate, melody ideas |
| **Playlist** (F5) | Pattern, audio and automation clips on free tracks. Slip, slice, loop zone, markers. Drop audio files directly |
| **Mixer** (F9) | Master and 16 tracks, meters, 16 effects, sends, routing, sidechain |

- **24 original songs**, each a full editable project, free to remix and release
- **100+ synthesised one-shots, 50 instruments, drum, bass and melody loops** in the key and tempo of the project
- **Import** WAV, MP3, OGG, FLAC, M4A (depending on the browser), MIDI, folders. Tempo and key are detected. Songs can be split into voice, drums, bass and music
- **Export** WAV 16/24-bit, stems, MIDI, project file
- **Remix path** in 12 chapters, from a song to a 3-minute remix: take-down test, line up, white keys trick, chord maker, kick finder, audio editor, starting levels, reverse reverb, risers, movements, one-click arrangement ([what each tool does](docs/SPEC.md#104-the-remix-path-12-chapters))
- **Several tempos in one song**: paint slow parts, climbs and fast parts. A voice can keep its real speed in the breaks while the drop runs at 150 BPM ([how](docs/SPEC.md#105-several-tempos-in-one-song))
- **Dictionary**: about 60 studio words in plain language
- **Guide** for 10 goals: steps tick themselves from what is really in the project

[Live preview](https://claude.ai/artifact/992Ab1DX4E4YEbjVJUGiKh) (private to the owner until shared; WAV and MIDI arrive in a zip there) · [Put it on a server](DEPLOY.md) · [Specification](docs/SPEC.md) (section 10 describes this version) · Try it locally: `cd app && python3 -m http.server 8000`

FL Studio is a trademark of Image-Line. This project is independent and contains none of its code, sounds or graphics.
