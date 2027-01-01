# BRUNO AERO — FILM 001 / THE BEGINNING

A 60-second, 9:16 Remotion production project for the first BRUNO AERO brand film.

## What is already authored
- Exact official BA monogram is copied from the site's existing `assets/bruno-aero-mark.svg` at render time by the workflow.
- 60-second, 1080 × 1920, 30 fps composition with six timed sequences.
- Original generated atmospheric electronic score (procedural synthesis; not a recorded orchestra).
- Drone Guard AI concept interface, explicitly marked as illustrative and not a real software screenshot.
- Accurate project wording: HSA-700 U-01 V1 is a concept study; Drone Guard AI is in development.
- Final BRUNO AERO end card and website destination.

## One required real asset
The actual HSA-700 model is rendered automatically from the original STL by Blender in the GitHub Actions workflow. Upload the supplied model to:

`film-001/public/models/HSA-700 U-01 V1.stl`

The Blender script imports the real mesh, preserves its geometry and proportions, applies presentation materials and cinematic lighting, and creates `public/assets/hsa-700-preview.png`. It does not substitute a generic aircraft.

## Optional narration
Record the approved narration as a WAV file and add it at:

`film-001/public/audio/voiceover.wav`

If absent, the project renders with the original score and titles only. The narration script is in `NARRATION.md`.

## Render locally
From this directory:

```bash
npm install
npm run render
```

Output: `out/BRUNO-AERO-FILM-001.mp4`

## Render on GitHub
1. Add `public/assets/hsa-700-preview.png` (rendered from the real STL).
2. Optionally add `public/audio/voiceover.wav`.
3. Open Actions → **Render BRUNO AERO Film 001** → Run workflow.
4. Download the `BRUNO-AERO-FILM-001` artifact when the workflow completes.

The workflow does not publish the film automatically and does not change the live website.

## Honest production status
This repository contains the video project and render pipeline, not a completed MP4. Final review is still required for model framing, narration synchronisation, audio mix and the full export.
