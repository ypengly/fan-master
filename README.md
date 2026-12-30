# 🌀 FAN MASTER

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge&logo=three.js&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-000000?style=for-the-badge)
![Drei](https://img.shields.io/badge/Drei-Helpers-8B5CF6?style=for-the-badge)
![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**An interactive 3D standing electric fan.**

*Power · Speed · Oscillate · Height · Sound — all in 3D*

[🚀 Install and Run](#-install-and-run) • [🎮 Controls](#-controls) • [🌀 About the On-Screen Speed](#-about-the-on-screen-speed) • [🏗️ Structure](#-structure) • [⚡ Performance](#-performance-notes)

</div>

---

## 📖 Overview

**FAN MASTER** is an **interactive 3D standing electric fan** built with **React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Tailwind CSS, Framer Motion, and Lucide**.

### Core Idea

> **A real fan you can spin up, oscillate, and adjust — in 3D, in your browser.**
>
> **Smooth physics-feel acceleration and coasting — not instant on/off.**

### The Fan Experience

```mermaid
flowchart LR
    Start["🎬 Start<br/>Fan at rest"] --> Power["🔘 Power<br/>smooth acceleration"]
    Power --> Speed["🎚️ Speed<br/>1 · 2 · 3"]
    Speed --> Spin["🌀 Spin<br/>180 · 650 · 1,200 RPM"]
    Spin --> Osc["↔️ Oscillate<br/>45° each way"]
    Spin --> Height["↕️ Stand height<br/>raise or lower"]
    Power --> Sound["🔊 Speaker<br/>unmute"]
    Power --> Reset["🔄 Reset<br/>camera · fullscreen"]

    style Start fill:#61DAFB,color:#000
    style Power fill:#FF6B6B,color:#fff
    style Speed fill:#FFB454,color:#000
    style Spin fill:#8B5CF6,color:#fff
    style Osc fill:#22C55E,color:#fff
    style Height fill:#0EA5E9,color:#fff
    style Sound fill:#FFD700,color:#000
    style Reset fill:#0f3460,color:#fff
```

---

## 🚀 Install and Run

**Requires Node.js 20.19+ or 22.12+.**

```bash
npm install
npm run dev        # development server, http://localhost:5173
npm run build      # type check and production build into dist/
npm run preview    # serve the production build, http://localhost:4173
```

### 📱 Try It on a Phone

**On the same Wi-Fi:**

```bash
npm run dev -- --host
```

---

## 🚢 Deploy to Vercel

### From Git

1. **Push the folder to GitHub**
2. **In Vercel choose *Add New → Project*** and **import the repository**
3. **Vercel detects Vite** *(build command `npm run build`, output directory `dist`)*

> ✅ **No environment variables are needed.**

### From the Terminal

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

---

## 🎮 Controls

<div align="center">

| Control | What It Does |
|:-------:|-------------|
| **Power** | **Starts or stops the fan** with **smooth acceleration and coasting** |
| **1 / 2 / 3** | **180 / 650 / 1,200 RPM** *(disabled while off)* |
| **Oscillation** | **Sweeps the head 45° each way** |
| **Stand height** | **Raises or lowers the pole** |
| **Speaker** | **Unmutes sound** *(muted by default)* |
| **Reset · Fullscreen** | **Restores the camera** · **fills the screen** |
| **Drag · scroll · pinch** | **Rotates and zooms the camera** |

</div>

### 🔄 Starting Behavior

> **The fan starts at Level 1 the first time** — **then restarts at your last speed until the page is reloaded.**

---

## 🌀 About the On-Screen Speed

> **This is an honest note about how the visual speed works.**

<div align="center">

| Reality | Why |
|:-------:|-----|
| **The RPM readout shows the fan's nominal speed** | **It's the real number** |
| **The blades are drawn more slowly** | **At 60 fps, a literal 1,200 RPM turns them 120° per frame** — **so a five-blade rotor appears frozen or spinning backwards** |
| **Speeds still rise clearly from 1 to 3** | **The visual speed increases with each level** |
| **Motion blur is added with trailing blade copies** | **Compensates for the slower visual spin** |

</div>

### 🔧 The Mapping

> **The mapping is `visualRps` in `src/utils/fanAnimation.ts`.**

> 💡 **This is a real physics problem** — **called the wagon-wheel effect** — **and the honest solution is to slow the visual spin and add motion blur, not to pretend it's spinning at full speed.**

---

## 🏗️ Structure

```
fan-master/
├── src/
│   ├── components/
│   │   ├── Fan3D/       FanScene · FanModel · FanBlades
│   │   │                FanGrill · FanStand · FanBase
│   │   │                Airflow · materials
│   │   ├── controls/    PowerButton · SpeedControls
│   │   │                OscillationToggle · SoundToggle
│   │   └── ui/          Dashboard · StatusIndicator
│   │                    SpeedIndicator · IconButton
│   ├── hooks/           useFanController · useFanSound
│   ├── types/           fan.ts
│   ├── utils/           fanAnimation.ts
│   └── styles/          globals.css
│
└── public/
    └── sounds/          power-on · power-off · click
                         fan-running
                         (generated, synthetic)
```

### System Overview

```mermaid
flowchart TB
    subgraph UI["🖥️ UI Layer"]
        Dashboard["Dashboard"]
        Status["StatusIndicator<br/>SpeedIndicator"]
        Controls["PowerButton · SpeedControls<br/>OscillationToggle · SoundToggle"]
    end

    subgraph HOOKS["🪝 Hooks"]
        FanCtrl["useFanController<br/><em>fan state</em>"]
        FanSound["useFanSound<br/><em>audio</em>"]
    end

    subgraph FAN3D["🌀 Fan3D"]
        Scene["FanScene"]
        Model["FanModel"]
        Blades["FanBlades<br/><em>useFrame animation</em>"]
        Grill["FanGrill<br/><em>merged mesh</em>"]
        Stand["FanStand"]
        Base["FanBase"]
        Airflow["Airflow"]
        Mats["materials"]
    end

    subgraph UTILS["🧰 Utils"]
        Anim["fanAnimation.ts<br/>visualRps"]
    end

    subgraph PERSIST["🔊 Audio"]
        Sounds["public/sounds/<br/>generated · synthetic"]
    end

    UI --> HOOKS
    HOOKS --> FAN3D
    HOOKS --> UTILS
    FanSound --> PERSIST

    style UI fill:#61DAFB,color:#000
    style HOOKS fill:#8B5CF6,color:#fff
    style FAN3D fill:#22C55E,color:#fff
    style UTILS fill:#FFB454,color:#000
    style PERSIST fill:#FF6B6B,color:#fff
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **⚡ No re-renders while spinning** | **Blade angle and RPM live in a ref and update inside `useFrame`** — **spinning causes no React re-renders** |
| **🧊 Merged meshes** | **Each grill cage is merged into one mesh** — **fewer draw calls** |
| **📱 Device-aware quality** | **Touch devices and machines with four or fewer cores** get **no real-time shadows, fewer particles, and a lower pixel ratio** |
| **🔊 Sound is opt-in** | **Muted by default** — **the speaker button unmutes** |
| **🎯 Honest about visual speed** | **The RPM readout shows nominal speed** — **the visual blades are slower** — **and the code documents why** |
| **🖱️ Camera is free** | **Drag, scroll, or pinch to rotate and zoom** |
| **🔄 Smooth power** | **Smooth acceleration and coasting** — **not instant on/off** |

</div>

---

## ⚡ Performance Notes

<div align="center">

| Technique | Benefit |
|:---------:|---------|
| **Ref-based animation** | **Blade angle and RPM live in a ref and update inside `useFrame`** — **no React re-renders while spinning** |
| **Merged grill meshes** | **Each grill cage is merged into one mesh** — **fewer draw calls** |
| **Adaptive quality** | **Touch devices and machines with four or fewer cores** get **no real-time shadows, fewer particles, and a lower pixel ratio** |

</div>

---

## 🗺️ Roadmap

### ✅ Current

- [x] React + TypeScript + Vite foundation
- [x] Three.js with React Three Fiber and Drei
- [x] Tailwind CSS styling, Framer Motion, and Lucide icons
- [x] **3D standing electric fan** built from procedural parts
- [x] **Power** with smooth acceleration and coasting
- [x] **Three speeds** — 180 · 650 · 1,200 RPM
- [x] **Oscillation** sweeping 45° each way
- [x] **Stand height** control
- [x] **Sound** — muted by default, unmute via the speaker button
- [x] **Reset and fullscreen** camera controls
- [x] **Drag, scroll, and pinch** to rotate and zoom
- [x] **Synthesized sounds** — power-on, power-off, click, fan-running
- [x] **Ref-based blade animation** — no React re-renders while spinning
- [x] **Merged grill meshes** for performance
- [x] **Adaptive quality** — no shadows on touch or low-core devices, fewer particles, lower pixel ratio
- [x] **Honest documentation of the visual speed mapping** — `visualRps` in `src/utils/fanAnimation.ts`
- [x] **Vercel deployment** with automatic Vite detection
- [x] **No environment variables required**

### 🔜 Future Ideas

- [ ] **Additional fan models** — beyond the current standing fan
- [ ] **More speed levels** beyond 1, 2, and 3
- [ ] **More airflow effects** — streamers, light objects blown around
- [ ] **Color customization** — fan body, grill, blades
- [ ] **Timer** — auto-off after a duration
- [ ] **Sound options** — multiple fan sounds and volume control
- [ ] **Presets** — save favorite configurations
- [ ] **Room environment** — the fan in a virtual room
- [ ] **Mobile-optimized controls** — beyond the current touch support
- [ ] **Localization** — bilingual UI

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep animation out of React state** — blade angle and RPM belong in a ref updated inside `useFrame`
3. **Keep meshes merged** — the grill cages must stay merged for draw-call efficiency
4. **Preserve the adaptive quality path** — touch devices and low-core machines must get the lighter profile
5. **Keep the sound opt-in** — muted by default, unmuted via the speaker button
6. **Keep the visual speed mapping honest** — `visualRps` documents the wagon-wheel effect tradeoff
7. **Keep the smooth power behavior** — acceleration and coasting, not instant on/off
8. **Keep the deployment zero-config** — no environment variables required
9. **Test on desktop and mobile** before submitting
10. Submit a Pull Request

### Guidelines

- **Never move animation state into React**
- **Never ship an unmerged grill**
- **Never remove the adaptive quality path**
- **Never autoplay sound**
- **Never claim the blades spin at the full RPM in the visual**
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Three.js and React Three Fiber** — for 3D that feels like React
- **The wagon-wheel effect** — for making fan animation an interesting problem
- **Every fan that ever made you lean in and feel the breeze** — this one's for you

---

<div align="center">

### 🌀 POWER. SPIN. OSCILLATE. CHILL.

**An interactive 3D standing electric fan.**

**Smooth acceleration. Honest visual speed. Adaptive quality. Zero config to deploy.**

<br>

> ⚠️ **The RPM readout shows nominal speed — the blades are drawn slower, with motion blur, so the visual stays readable.**

<br>

⭐ If FAN MASTER blew you away, consider giving it a star.

<br>

[⬆ Back to Top](#-fan-master)

</div>
