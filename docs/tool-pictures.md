# Pictures of the tool list

Rules by Mahsa, 30 December 2026. Follow them for every new tool, so that its picture is right the first time.

1. **One line first.** Before drawing, write: object the user works on → what the tool does → visible result. Only what the tool's official page states. If it is not stated there, ask Mahsa.
2. **Reuse what exists.** Same script, camera, light, colours and parts. Blue = data or result. Orange = only what the tool changes or finds. Never colour for decoration.
3. **One action.** At most 3 or 4 large objects, readable at 92 px. No text except numbers.
4. **One meaning per cue.** Dashed = hidden or missing. Change = before and after, with an arrow.
5. **Engineering check.** Rebar is inside the concrete. Gravity pipes only fall. Analytical lines follow their elements. Layers move with their wall. Nothing floats. No metaphors (no smoke clouds).
6. **Hide the name.** Can a BIM professional guess the job? If not, redo it before showing it.
7. **Show, then wait.** Show Mahsa the picture and its line. Publish only after Mahsa's yes.

## How to make one

- Script: `scripts/tool-pictures.py`. Shared parts are at the top (wall, I beam, duct, pipe, rebar cage, room, sheet, number tag, arrow, crossed eye); below them there is one small scene for each tool.
- Add a scene: a function with the name of the picture, marked `@s`. The camera frames it by itself.
- Install once: `pip install bpy pillow numpy`.
- Small preview: `Q=16,376,282 python3 scripts/tool-pictures.py NAME`. Final: the same command without `Q=...`.
- It writes `tool-pictures/NAME.webp`. In `radar.json`, set `"pic": "NAME"` on the tool.
- The number tags use the font DejaVu Sans Bold; its path is in the script (`FONT`).
- See-through concrete: put the object in `gl(...)`.
- Our own 3D geometry only: no logos, vendor screenshots, AI or stock images. If a model by others is used, credit its licence.
