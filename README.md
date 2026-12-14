# Visual Story Studio

Code-driven 2D and 2.5D explainer videos. Scripts and scenes live as React and
data inside this repo; renders happen on GitHub Actions and come out as MP4.

## How a video is made

1. Pick one idea and write the narration first.
2. Storyboard it scene by scene, one idea per scene.
3. Add a folder under `src/videos/<video-name>/` with `props.json`, `theme.json`
   and `index.ts`. Register it in `src/Root.tsx`.
4. Put narration under `public/vo/<video-name>/<scene-id>.mp3`, then set each
   scene's `seconds` from the real file length.
5. Run the Render workflow, download the MP4 artifact, upload it to YouTube.

## Requirements for a scene list

- Each `scene.seconds` must match its narration file, rounded up. Picture and
  voice are driven by the same numbers, so a wrong value shifts everything after
  it.
- `scene.title` is the only on-screen text for the scene. Six words or fewer.
  No step numbers, no corner labels.
- Ground and accent colour come from the subject of the video, not from a
  default palette. Set them in `theme.json`.

## Local commands

```
npm install
npm run dev          # Remotion Studio preview
npm run typecheck
npx remotion still Template out/f.png --frame=0
```

## Layout

```
skills/              reference rules for making the videos
scripts/             contact-sheet, mp4 probe, frame seek helpers
src/components/      scene, captions, audio, font loading
src/videos/          one folder per video
public/vo/           narration per video
public/sfx/          sound effects
public/music/        music beds
public/fonts/        bundled Noto fonts for Bangla, Hindi and Latin
```

Fonts are bundled and loaded before the first frame, so a render never depends
on a network request and Bangla and Hindi text shapes correctly on the runner.
