# Island Quest

A small 3D collect-a-thon you can play in the browser. Run around a floating island, grab crystals, dodge slimes, ride a moving platform, and race the clock.

Built so an 8–12 year old can change the game: edit one numbers file, add objects to a list, or press **T** and drag sliders.

## Play

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

| Key | What it does |
| --- | --- |
| WASD / arrows | Move |
| Space | Jump (double-jump is on by default) |
| Shift | Run |
| Drag | Look around |
| T | Show or hide live sliders |
| R | Restart |

On a phone, a joystick and Jump button appear. After the first build, `npm run dev:lan` shares the in-progress game on wifi. Until then, deploy the static build and open the public link.

## Change the game

- `src/game-config.js` — jump height, gravity, how many crystals you need
- `src/level.js` — trees, rocks, crystals, slimes, platforms
- `src/models.js` — names of 3D files in `public/models`

Add a tree:

```js
{ model: "tree", position: [4, 0, -6], scale: 1.2 },
```

Save. It appears without restarting.

## 3D models

The game ships with built-in low-poly shapes so it always looks like a game, plus generated `.glb` files in `public/models` you can replace.

```bash
npm run models:generate
npm run models:optimize
```

To make your own (draw a monster, photograph it, get a GLB back), see [docs/making-assets.md](docs/making-assets.md).

## Build and share

```bash
npm run build
npm run preview
```

`dist/` is a static site. Drop it on [Netlify](https://www.netlify.com/) or GitHub Pages. `vite.config.js` uses `base: './'` so either host works.

## Stack

React 19, Three.js, React Three Fiber, Rapier, Ecctrl, Leva, Vite.
