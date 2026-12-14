# Template video

Copy this folder to a new name under `src/videos/` to start a video.

1. Rename `slug` in `props.json` to the folder name.
2. Write the narration lines and the on-screen titles scene by scene.
3. Generate narration into `public/vo/<slug>/`, one file per `scene.id`.
4. Set each `seconds` from the real audio length, rounded up to the nearest
   eighth of a second.
5. Set `ground`, `ink` and `accent` in `theme.json` for this subject. Do not
   reuse the defaults unless the subject genuinely fits them.
6. Register the video in `src/Root.tsx`.
