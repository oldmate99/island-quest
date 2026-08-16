# Making new 3D things for Island Quest

You do not need Blender to add a tree, a mushroom, or a monster. Draw it, generate it, drop it in, and play.

## The fast loop

1. Think of a thing. "A wobbly purple mushroom" is perfect.
2. Make a 3D model (pick one path below).
3. Download it as a **GLB** file.
4. Run the optimizer (optional, but good for phones):

   ```bash
   npm run models:optimize
   ```

5. Put the file in `public/models/`, for example `public/models/mushroom.glb`.
6. Register the name in `src/models.js` if it is a new kind of thing.
7. Add a line in `src/level.js`:

   ```js
   { model: "mushroom", position: [2, 0, -4], scale: 1.2 },
   ```

8. Save. The game updates in about a second.

## Path A — draw it

These tools take a photo or a drawing:

- [Tripo](https://www.tripo3d.ai/) — best for games. Ask for a low polygon count (under 5,000 faces).
- [Meshy](https://www.meshy.ai/) — good textures. Use Low Poly mode. Free-tier files are CC BY 4.0.
- [Hunyuan3D](https://3d.hunyuan.tencent.com/) — about 20 free generations a day.

Tips that help:

- Draw one object, from the side, on a plain background.
- Say "low poly, game asset, clean colors, no stand".
- Keep moving parts as separate objects. AI usually gives you one fused mesh.

## Path B — type it

Same tools, text instead of a drawing:

> low poly cartoon palm tree, bright green leaves, brown trunk, game ready, 2000 triangles

## Path C — Kenney / Quaternius packs

Free CC0 packs you can use with no credit required:

- [Kenney Nature Kit](https://kenney.nl/assets/nature-kit)
- [Quaternius packs](https://quaternius.com/)

Export or convert to GLB, then follow the same drop-in steps.

## What still needs a human

- Characters that walk nicely: use a ready-made animated CC0 character, or keep the built-in explorer.
- Things that open, spin, or have separate moving parts: generate the pieces one at a time.
- Hero-quality close-ups: a quick tidy in Blender still helps.

## If a model looks huge or tiny

Change `scale` in `src/level.js`. `0.5` is half size. `2` is double.
