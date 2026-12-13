# A 30-second motion reel, rebuilt in code

Four films playing at once: 910 frames at 1280x720, with their own voices and music.

![One frame of the rebuild](preview.jpg)

This is a study that rebuilds [the reel Mark Vassilevskiy (@MarkKnd) posted from his team's work for Google](https://x.com/MarkKnd/status/2127178039209472193). The design, script and timing are theirs. None of the original footage or audio is in here.

Built by GPT-6.3 Astra in Phoenix, working from a long brief written by Claude. It took about four hours.

## Run it

Linux, Node 22, Python 3 and FFmpeg 8 with libx264. No GPU or accounts needed.

```bash
git clone https://github.com/md-exitcode0/astra-motion-rebuild
cd astra-motion-rebuild
python3 src/build.py
```

The video lands in `reprint/`. It needs about 5 GB of temporary space (`--scratch DIR` picks where).

- `--frames 0,300,909` renders just those frames
- `--ref original.mp4` also makes a side-by-side, if you have your own copy of the original
- `--remix` rebuilds the sound from the takes (`pip install -r src/requirements.txt`, FFmpeg with `rubberband`)

## What's where

| Folder | What's in it |
| --- | --- |
| `src/tracks/` | The four panels, scene by scene |
| `src/lib/` | Easing, masks, glows, type and effects |
| `src/racer/` | The little 3D desk race (Python and GLSL) |
| `src/sound/` | Score, voice takes and mix |
| `src/assets/`, `src/wardrobe/` | Fonts, icons and still art |

The fuzzy creature ships as a rendered still.

## Licence and credits

The code is MIT. These are not covered by it:

- Google product names and logos are Google's trademarks. This is not a Google project.
- The original reel's creative work belongs to its makers.
- Fonts: Google Sans, Google Sans Flex, Roboto, Roboto Mono, Crimson Pro, Barlow Condensed (licences in `src/assets/type/`)
- Icons: Material Symbols, Apache 2.0
- 3D pieces: Kenney Racing Kit, CC0
- Instruments: Versilian Community Sample Library, CC0
- Voices generated with Qwen3-TTS and Kokoro-82M
- Still art generated with Google Flow
- A few glow, type and gradient effects are canvas takes on ideas from Details and Hyperiux
