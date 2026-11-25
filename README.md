# AI Expo Interactive Projects Showcase

A curated, organized collection of **17 standalone HTML5 interactive games, educational simulations, and AI-powered experiences** prepared for deployment on an **AI Expo showcase website**.

Every project is a self-contained single-file web application (`.html`) with inline logic, styling, and synthesized Web Audio (where applicable), organized into clean, URL-safe category directories under `projects/`.

---

## Directory Structure

```text
AI_EXPO/
├── index.html                             # Vite entry HTML
├── package.json                           # React 19 + Vite 7 + Tailwind CSS v4
├── vite.config.ts                         # Relative base + vite-plugin-singlefile
├── src/
│   ├── App.tsx                            # Xplora 2K26 showcase portal UI & inline/tab launcher
│   ├── data.ts                            # Structured metadata for all 17 AI Expo projects
│   └── index.css                          # Theme tokens & animations
├── README.md                              # Showcase overview & quick navigation
├── PROJECT_CATALOG.md                     # Detailed analysis & metadata for all 17 projects
├── TECH_ARCHITECTURE.md                   # Rendering engines, CDNs, storage & integration specs
├── DEPLOYMENT.md                          # Static hosting & AI Expo booth deployment checklist
└── public/
    ├── images/
    │   ├── covers/                        # 17 bespoke SVG cover cards
    │   └── *.jpg                          # Festival hero, ISRO, and venue photography
    └── projects/
        ├── math-learning/                 # 8 interactive math & curriculum games
        ├── logic-physics-stem/            # 4 tactical, structural, physics & space STEM projects
        ├── sports-ai-games/               # 2 sports trivia & arcade duel projects
        └── action-arcade-3d/              # 3 real-time 3D/2.5D action & physics sandboxes
```

---

## Documentation Suite

| Document | Purpose |
| :--- | :--- |
| [PROJECT_CATALOG.md](./PROJECT_CATALOG.md) | Complete project-by-project breakdown: genres, learning goals, modes, controls, original-to-new filename mapping, and expo booth tips. |
| [TECH_ARCHITECTURE.md](./TECH_ARCHITECTURE.md) | Cross-project stack audit: 2D Canvas vs Three.js (`r128` / `0.160.0`) vs React 18, external CDNs, `localStorage` isolation, Web Audio, and portal integration notes. |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Static hosting guide (GitHub Pages, Netlify, Vercel, Cloudflare Pages), Expo Wi-Fi / CDN considerations, and device/input readiness. |

---

## Project Index at a Glance

### 1. Math & Curriculum Learning (`public/projects/math-learning/`) — 8 Projects
| Project | Title | Engine | Link |
| :--- | :--- | :--- | :--- |
| Ball Magix | *BALL MAGIX – Interactive Mathematics Basketball Game* | 2D Canvas | [ball-magix.html](./public/projects/math-learning/ball-magix.html) |
| Catpilla | *CATERPILLAR - Forest of Numbers* | 2D Canvas | [catpilla.html](./public/projects/math-learning/catpilla.html) |
| Mr. Coco Fractions | *MR. COCO — 3D Fraction Puzzle Adventure* | Three.js `r128` | [coco-fractions.html](./public/projects/math-learning/coco-fractions.html) |
| Math Maze | *MATH MAZE — Think. Navigate. Calculate. Eat!* | 2D Canvas | [math-maze.html](./public/projects/math-learning/math-maze.html) |
| Neko's Algebra Quest | *Neko's Algebra Quest — 2.5D Washitsu Edition* | Three.js `r128` (2.5D) | [nekos-algebra-quest.html](./public/projects/math-learning/nekos-algebra-quest.html) |
| Percent Eater 3D | *PERCENT EATER 3D - WebGL Neon Math Battle* | Three.js `0.160.0` | [percent-eater-3d.html](./public/projects/math-learning/percent-eater-3d.html) |
| Prime Frog 3D | *PRIME FROG 3D: Rainbow Pond Adventure* | Three.js `r128` | [prime-frog-3d.html](./public/projects/math-learning/prime-frog-3d.html) |
| Teddy's Balloon Math | *Teddy's Balloon Math* | 2D Canvas | [teddys-balloon-math.html](./public/projects/math-learning/teddys-balloon-math.html) |

### 2. Logic, Physics & STEM (`public/projects/logic-physics-stem/`) — 4 Projects
| Project | Title | Engine | Link |
| :--- | :--- | :--- | :--- |
| EME — SOS: Pyroclasm 3D | *EME — SOS: PYROCLASM 3D* | Three.js `0.160.0` | [eme-sos-pyroclasm-3d.html](./public/projects/logic-physics-stem/eme-sos-pyroclasm-3d.html) |
| Slingshot Football | *Slingshot Football - 2D Educational Physics Game* | 2D Canvas | [slingshot-football.html](./public/projects/logic-physics-stem/slingshot-football.html) |
| Starhunt | *STARHUNT: Cosmic Explorer* | React 18 + Three.js `r128` | [starhunt-cosmic-explorer.html](./public/projects/logic-physics-stem/starhunt-cosmic-explorer.html) |
| Webi | *WEBI — Find the Spider* | 2D Canvas | [webi-find-the-spider.html](./public/projects/logic-physics-stem/webi-find-the-spider.html) |

### 3. Sports & AI Games (`public/projects/sports-ai-games/`) — 2 Projects
| Project | Title | Engine | Link |
| :--- | :--- | :--- | :--- |
| I Football Q | *I FOOTBALL Q — AI-Powered Football Quiz & Gaming Platform* | DOM / Gemini API + Offline Bank | [i-football-q.html](./public/projects/sports-ai-games/i-football-q.html) |
| Retro Finger Cricket | *FINGER CRICKET - Retro 8-Bit Arcade Edition* | 2D Canvas | [retro-finger-cricket.html](./public/projects/sports-ai-games/retro-finger-cricket.html) |

### 4. 3D Action & Arcade (`public/projects/action-arcade-3d/`) — 3 Projects
| Project | Title | Engine | Link |
| :--- | :--- | :--- | :--- |
| Collision X | *COLLISION X — 3D Arcade Car Collision Game* | Three.js `r128` + 2D HUD | [collision-x.html](./public/projects/action-arcade-3d/collision-x.html) |
| Giant Toy | *GIANT TOY — Lilliputian Siege* | Three.js `r128` + 2D HUD | [giant-toy.html](./public/projects/action-arcade-3d/giant-toy.html) |
| Shadow Blade | *SHADOW BLADE: 20 TRIALS — 2.5D Stylish Action* | Three.js `r128` (2.5D) | [shadow-blade-2-5d.html](./public/projects/action-arcade-3d/shadow-blade-2-5d.html) |

---

## Quick Local Preview & Build

```powershell
# Install dependencies (first time only)
npm install

# Run the Xplora 2K26 showcase portal with all 17 projects
npm run dev

# Build production bundle into dist/
npm run build
```

Because `percent-eater-3d.html` and `eme-sos-pyroclasm-3d.html` use `<script type="module">` with ES import maps and `starhunt-cosmic-explorer.html` uses Babel standalone JSX transpilation, always preview through Vite (`npm run dev` / `npm run preview`) or a local HTTP server rather than `file://`.
