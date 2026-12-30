# FAN MASTER

An interactive 3D standing electric fan built with React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Tailwind CSS, Framer Motion and Lucide.

## Install and run

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # development server, http://localhost:5173
npm run build      # type check and production build into dist/
npm run preview    # serve the production build, http://localhost:4173
```

To try it on a phone on the same Wi-Fi: `npm run dev -- --host`.

## Deploy to Vercel

**From Git:** push the folder to GitHub, choose *Add New → Project* in Vercel and import the repository. Vercel detects Vite (build command `npm run build`, output directory `dist`). No environment variables are needed.

**From the terminal:**

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

## Controls

| Control | What it does |
| --- | --- |
| Power | Starts or stops the fan with smooth acceleration and coasting |
| 1 / 2 / 3 | 180 / 650 / 1,200 RPM (disabled while off) |
| Oscillation | Sweeps the head 45° each way |
| Stand height | Raises or lowers the pole |
| Speaker | Unmutes sound (muted by default) |
| Reset, Fullscreen | Restores the camera; fills the screen |
| Drag, scroll or pinch | Rotates and zooms the camera |

The fan starts at Level 1 the first time, then restarts at your last speed until the page is reloaded.

## About the on-screen speed

The RPM readout shows the fan's nominal speed, but the blades are drawn more slowly. At 60 fps, a literal 1,200 RPM turns them 120° per frame, so a five-blade rotor appears frozen or spinning backwards. Speeds still rise clearly from 1 to 3, and motion blur is added with trailing blade copies. The mapping is `visualRps` in `src/utils/fanAnimation.ts`.

## Structure

```
src/
  components/
    Fan3D/     FanScene, FanModel, FanBlades, FanGrill, FanStand, FanBase, Airflow, materials
    controls/  PowerButton, SpeedControls, OscillationToggle, SoundToggle
    ui/        Dashboard, StatusIndicator, SpeedIndicator, IconButton
  hooks/       useFanController, useFanSound
  types/       fan.ts
  utils/       fanAnimation.ts
  styles/      globals.css
public/sounds/ power-on, power-off, click, fan-running (generated, synthetic)
```

## Performance notes

- Blade angle and RPM live in a ref and update inside `useFrame`, so spinning causes no React re-renders.
- Each grill cage is merged into one mesh.
- Touch devices and machines with four or fewer cores get no real-time shadows, fewer particles and a lower pixel ratio.
