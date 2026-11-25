# Project Catalog & Detailed Analysis

This document catalogs all **17 projects** in the AI Expo collection, grouped into four thematic tracks. All filenames have been normalized to lowercase kebab-case without spaces or duplicate suffixes (`(1)`) for clean static web hosting.

---

## Filename Migration Map

| Original Filename | Organized Path | Category |
| :--- | :--- | :--- |
| `Ball_MAgix.html` | `public/projects/math-learning/ball-magix.html` | Math & Learning |
| `Catpilla.html` | `public/projects/math-learning/catpilla.html` | Math & Learning |
| `COCOFRACTIONS.html` | `public/projects/math-learning/coco-fractions.html` | Math & Learning |
| `MATHMAZE.html` | `public/projects/math-learning/math-maze.html` | Math & Learning |
| `neko_s_algebra_quest_2_5d.html` | `public/projects/math-learning/nekos-algebra-quest.html` | Math & Learning |
| `PERCENT_EATER.html` | `public/projects/math-learning/percent-eater-3d.html` | Math & Learning |
| `Prime Frog.html` | `public/projects/math-learning/prime-frog-3d.html` | Math & Learning |
| `teddy_s_balloon_math.html` | `public/projects/math-learning/teddys-balloon-math.html` | Math & Learning |
| `eme_sos_pyroclasm_3d.html` | `public/projects/logic-physics-stem/eme-sos-pyroclasm-3d.html` | Logic, Physics & STEM |
| `slingshot_football (1).html` | `public/projects/logic-physics-stem/slingshot-football.html` | Logic, Physics & STEM |
| `starhunt_cosmic_explorer.html` | `public/projects/logic-physics-stem/starhunt-cosmic-explorer.html` | Logic, Physics & STEM |
| `webi_find_the_spider.html` | `public/projects/logic-physics-stem/webi-find-the-spider.html` | Logic, Physics & STEM |
| `IFOOTBALLQ.html` | `public/projects/sports-ai-games/i-football-q.html` | Sports & AI Games |
| `retro_finger_cricket.html` | `public/projects/sports-ai-games/retro-finger-cricket.html` | Sports & AI Games |
| `CollisionX.html` | `public/projects/action-arcade-3d/collision-x.html` | 3D Action & Arcade |
| `GIANT_TOY.html` | `public/projects/action-arcade-3d/giant-toy.html` | 3D Action & Arcade |
| `shadow_blade_2_5d_devil_edition.html` | `public/projects/action-arcade-3d/shadow-blade-2-5d.html` | 3D Action & Arcade |

---

## Track 1: Math & Curriculum Learning (`projects/math-learning/`)

### 1. Ball Magix (`ball-magix.html`)
- **Full Title:** *BALL MAGIX – Interactive Mathematics Basketball Game*
- **Size / Lines:** ~61 KB / 1,571 lines
- **Concept:** Sports-themed arithmetic shooter where solving math problems powers basketball shots across **10 progressive levels**.
- **Controls & Devices:** On-screen numeric keypad (`0–9`, `-`, `⌫`, `C`, `SHOOT 🎯`). Mouse/touch friendly; designed primarily around clickable/tappable keypad UI.
- **Tech & Persistence:** HTML5 2D Canvas, Tailwind CSS CDN, Google Fonts (`Chango`, `Fredoka`, `Outfit`), Web Audio API, `localStorage` (`ball_magix_progress`).

### 2. Catpilla (`catpilla.html`)
- **Full Title:** *CATERPILLAR - Forest of Numbers*
- **Size / Lines:** ~65 KB / 1,644 lines
- **Concept:** Grid/arcade math adventure set in a forest canopy where players guide a caterpillar to collect target numbers (such as squares) while advancing through unlocked levels.
- **Controls & Devices:** Keyboard directional input + on-screen D-pad (`▲`, `◀`, `▶`, `▼`) with touch support.
- **Tech & Persistence:** HTML5 2D Canvas, Tailwind CSS CDN, Google Fonts (`Baloo 2`, `Fredoka`), Web Audio API, `localStorage` (`caterpillar_highscore`).

### 3. Mr. Coco Fractions (`coco-fractions.html`)
- **Full Title:** *MR. COCO — 3D Fraction Puzzle Adventure*
- **Size / Lines:** ~113 KB / 2,902 lines
- **Concept:** Halloween-themed 3D fraction puzzle game across **10 levels** where players combine pumpkin wedges and bars to form **ONE WHOLE**, race a haunted clock, build streaks, and battle **Baron Von Fraction**.
- **Modes:** Fraction Lab, Speed Challenge, Boss Battle, plus hint/clear tools and sound controls.
- **Controls & Devices:** Drag or tap 3D pieces (desktop mouse & touch supported).
- **Tech & Persistence:** Three.js `r128`, Tailwind CSS CDN, Google Fonts (`Fredoka`, `Nunito`), Web Audio API, `localStorage` (`mr_coco_fraction_save_v1`).

### 4. Math Maze (`math-maze.html`)
- **Full Title:** *MATH MAZE — Think. Navigate. Calculate. Eat!*
- **Size / Lines:** ~97 KB / 2,393 lines
- **Concept:** Retro CRT-styled arcade maze game spanning **12 stages** across **4 grade tiers**:
  - Grades 1–2: Addition, Subtraction, Numbers
  - Grades 3–4: Multiplication, Division, Place Value
  - Grades 5–6: Fractions, Decimals, Factors
  - Grades 7–8: Integers, Percentages, Ratios, Algebra
- **Modes:** Adventure (solve 5 & reach exit), Time Attack (90s blitz), Challenge (fast bugs & 2 lives), Practice (infinite lives).
- **Controls & Devices:** Keyboard + touch controls; toggleable SFX, BGM, and CRT scanline filter.
- **Tech & Persistence:** HTML5 2D Canvas, Tailwind CSS CDN, Google Fonts (`Press Start 2P`, `VT323`), Web Audio API, `localStorage` (`math_maze_arcade_v1`).

### 5. Neko's Algebra Quest (`nekos-algebra-quest.html`)
- **Full Title:** *Neko's Algebra Quest — 2.5D Washitsu Edition*
- **Size / Lines:** ~121 KB / 2,893 lines
- **Concept:** Cozy Japanese washitsu-room 2.5D adventure teaching algebraic **like terms** (e.g., merging `4b` and `6b` while keeping distinct variables separate). Players pounce on glowing floating *ema* plaques and combine collected term chips in an Expression Builder.
- **Controls & Devices:** `WASD` / Arrow keys, click-to-move on tatami floor, `SPACE` / `E` / Catch button to pounce, drag to tilt 3D camera, plus on-screen D-pad for touch.
- **Tech & Persistence:** Three.js `r128`, Tailwind CSS CDN, Google Fonts (`Inter`, `Noto Serif`), Web Audio API, `localStorage` (`neko_score`, `neko_fish`, `neko_level`, `neko_high_streak`).

### 6. Percent Eater 3D (`percent-eater-3d.html`)
- **Full Title:** *PERCENT EATER 3D - WebGL Neon Math Battle*
- **Size / Lines:** ~76 KB / 1,773 lines
- **Concept:** Real-time 3D WebGL neon arena battle where players hunt target percentage tokens (e.g., even vs. odd percentages) while avoiding penalty items (`-5 pts`). Supports Quick Start (`90s`) and configurable `60s / 90s / 120s` matches with difficulty tiers starting from Beginner (Ages 8–10).
- **Controls & Devices:** `WASD` / Arrow keys + on-screen touch directional buttons + `3D` camera toggle.
- **Tech & Persistence:** Three.js `0.160.0` (ES Module via `importmap`), Tailwind CSS CDN, Google Fonts (`Chakra Petch`, `Orbitron`, `Inter`), Web Audio API. No `localStorage`.

### 7. Prime Frog 3D (`prime-frog-3d.html`)
- **Full Title:** *PRIME FROG 3D: Rainbow Pond Adventure*
- **Size / Lines:** ~132 KB / 2,825 lines
- **Concept:** 3D pond-hopping adventure across **15 Rainbow Pond Realms** with Ribbit and an elemental star wand. Players identify prime numbers, avoid composite traps, and use 4 elemental abilities (Lightning, Water, Snow, Music) with rainbow candy bursts.
- **Controls & Devices:** Drag water to tilt 3D view, click/tap lily pads or press `1–4`, press `E` for Wand Aura. Desktop & touch friendly.
- **Tech & Persistence:** Three.js `r128`, Tailwind CSS CDN, Google Fonts (`Bangers`, `Fredoka`, `Nunito`), Web Audio API, `localStorage` (`prime_frog_3d_highscore`, `prime_frog_3d_unlocked`, `prime_frog_3d_sound`).

### 8. Teddy's Balloon Math (`teddys-balloon-math.html`)
- **Full Title:** *Teddy's Balloon Math*
- **Size / Lines:** ~64 KB / 1,990 lines
- **Concept:** Whimsical **20-level** multiplication adventure where Teddy carries a question balloon (`6 × 4 = ?`) and bumps into matching answer balloons to build a bouquet while avoiding wrong balloons.
- **Modes:** Play Adventure (with hearts), Practice (no lives), Level Select.
- **Controls & Devices:** `WASD` / Arrow keys + on-screen virtual joystick / touch controls.
- **Tech & Persistence:** HTML5 2D Canvas, **zero CSS framework CDN** (pure custom CSS + Google Fonts `Fredoka One`, `Quicksand`), Web Audio API, `localStorage` (`teddys_balloon_math_save_v1`).

---

## Track 2: Logic, Physics & STEM (`projects/logic-physics-stem/`)

### 9. EME — SOS: Pyroclasm 3D (`eme-sos-pyroclasm-3d.html`)
- **Full Title:** *EME — SOS: PYROCLASM 3D*
- **Size / Lines:** ~114 KB / 2,694 lines
- **Concept:** Tactical 3D tabletop evolution of the classic **SOS** board game with heat/volatility mechanics, **Incendiary AoE** (`3×3` blast, `+25%` heat), **Fuse Countdown Dice** (`3 → 2 → 1 → BOOM`) that can be disarmed (`+75 PTS`), **Bonus Turn** toggle, and **Easy / Med / Hard** AI opponents.
- **Controls & Devices:** `OrbitControls` (left-drag orbit, right-drag pan, scroll zoom), `[S]`/`[O]` token keys, `[1][2][3]` mode hotkeys, 3 camera presets (`3D ISO`, `LOW DRAMATIC`, `TOP-DOWN`), touch compatible.
- **Tech & Persistence:** Three.js `0.160.0` + `OrbitControls` (ES Module via `importmap`), Tailwind CSS CDN, Google Fonts (`Inter`, `Orbitron`), Web Audio API. No `localStorage`.

### 10. Slingshot Football (`slingshot-football.html`)
- **Full Title:** *Slingshot Football - 2D Educational Physics Game*
- **Size / Lines:** ~82 KB / 2,004 lines
- **Concept:** Interactive 2D physics educational game featuring **10 Progressive Lessons in Motion, Angles & Force** (e.g., *First Kick* onward), teaching trajectory, launch velocity, and force vectors through football challenges.
- **Controls & Devices:** Drag-and-release slingshot aiming via mouse or touch.
- **Tech & Persistence:** HTML5 2D Canvas, Tailwind CSS CDN, Google Fonts (`Outfit`, `JetBrains Mono`), Web Audio API, `localStorage` (`sf_stars`, `sf_score`).

### 11. Starhunt: Cosmic Explorer (`starhunt-cosmic-explorer.html`)
- **Full Title:** *STARHUNT: Cosmic Explorer*
- **Size / Lines:** ~104 KB / 2,564 lines
- **Concept:** Weightless 3D solar system exploration mission where players fly around planets, shimmering rings, orbiting moons, and nebulae to locate **30 physically occluded hidden stars** (`+10 pts` each) rendered with UnrealBloom post-processing.
- **Controls & Devices:** Desktop mouse-look (click viewport for Pointer Lock or drag to look) + flight controls + quality/mute/fullscreen settings. Best showcased on desktop/laptop.
- **Tech & Persistence:** React 18 + ReactDOM + Babel Standalone + Three.js `r128` (`EffectComposer`, `UnrealBloomPass`, shader passes), Tailwind CSS CDN, Google Fonts (`JetBrains Mono`, `Orbitron`), Web Audio API, `localStorage` (`starhunt_quality`, `starhunt_muted`, `starhunt_best`).

### 12. Webi — Find the Spider (`webi-find-the-spider.html`)
- **Full Title:** *WEBI — Find the Spider*
- **Size / Lines:** ~120 KB / 2,777 lines
- **Concept:** Structural/graph-cut logic puzzle across **13 web levels** ("Remove the Least • Think Before You Snip!") where players sever silk strands with minimal cuts to reveal the spider while managing Silk Gold (`+50`) and Elastic Venom (`-1`), plus Undo, Hint, and Forest Achievements.
- **Modes:** Classic Mode, Daily Web (`+100` bonus), Time Attack, Webi Kids (relaxed & guided).
- **Controls & Devices:** Click/tap strands to snip; full desktop & touch support.
- **Tech & Persistence:** HTML5 2D Canvas, Tailwind CSS CDN, Google Fonts (`Fredoka`, `Plus Jakarta Sans`), Web Audio API, `localStorage` (`webi_save_v1`).

---

## Track 3: Sports & AI Games (`projects/sports-ai-games/`)

### 13. I Football Q (`i-football-q.html`)
- **Full Title:** *I FOOTBALL Q — AI-Powered Football Quiz & Gaming Platform*
- **Size / Lines:** ~145 KB / 2,761 lines
- **Concept:** Multi-arena football trivia & puzzle platform featuring **5 interactive arenas**:
  1. **AI Football Quiz Engine:** Dynamic Gemini-powered trivia across 13 categories and 4 difficulty tiers (with automatic fallback to a curated Matchday Question Bank if no API key is set).
  2. **Power Quiz Blitz:** 10/15/20-round rapid trivia with countdown multipliers and streak combos.
  3. **3×3 Puzzle Quiz Grid:** Club × Nation footballer intersection grid with autocomplete & rarity scores.
  4. **Guess The Player (GTP Scout):** Silhouette & 6 progressive scouting clues.
  5. **Build A Squad:** Interactive squad builder.
- **Controls & Devices:** Responsive DOM UI for desktop & mobile/touch.
- **Tech & Persistence:** Vanilla JS + DOM, Tailwind CSS CDN, Google Fonts (`Chakra Petch`, `Inter`), optional Gemini API (`gemini-3-flash-preview`) + built-in `CURATED_QUESTIONS` fallback. No `AudioContext` or `localStorage`.
- **Expo Note:** In the source (`line 1823`), `const apiKey = "";` is intentionally empty. Without a key, `fetchAiQuestionsFromGemini` retries 3 times (~7s total backoff) before loading `CURATED_QUESTIONS`. See [TECH_ARCHITECTURE.md](./TECH_ARCHITECTURE.md) and [DEPLOYMENT.md](./DEPLOYMENT.md).

### 14. Retro Finger Cricket (`retro-finger-cricket.html`)
- **Full Title:** *FINGER CRICKET - Retro 8-Bit Arcade Edition*
- **Size / Lines:** ~72 KB / 1,625 lines
- **Concept:** Authentic 8-bit hand/finger cricket (`0–6` simultaneous call) featuring coin toss (`HEADS`/`TAILS`, `BAT FIRST`/`BOWL FIRST`), target chasing, **1P vs AI Bot** (`EASY`, `MED`, `HARD`), and **2P Pass & Play** with hidden finger lock-in.
- **Controls & Devices:** On-screen `0–6` numeric buttons & arcade menus (mouse/touch friendly).
- **Tech & Persistence:** HTML5 2D Canvas, Tailwind CSS CDN, Google Fonts (`Press Start 2P`, `VT323`), Web Audio API. No `localStorage`.

---

## Track 4: 3D Action & Arcade (`projects/action-arcade-3d/`)

### 15. Collision X (`collision-x.html`)
- **Full Title:** *COLLISION X — 3D Arcade Car Collision Game*
- **Size / Lines:** ~147 KB / 3,413 lines
- **Concept:** High-octane 3D open-intersection vehicular stunt and demolition sandbox. Trigger chain-reaction explosions, smash heavy rigs, launch off stunt ramps, collect glowing road tokens, and switch across 4 camera modes (`CHASE`, `HIGH`, `HOOD`, `TOP`).
- **Controls & Devices:** Keyboard driving/drift/nitro + full on-screen `TOUCH` mode (`◀`, `▶`, `DRIFT`, `NITRO`, `BRK`, `GAS`).
- **Tech & Persistence:** Three.js `r128` + 2D HUD Canvas, Tailwind CSS CDN, Google Fonts (`Inter`, `Orbitron`), Web Audio API, `localStorage` (`collision_x_best`).

### 16. Giant Toy (`giant-toy.html`)
- **Full Title:** *GIANT TOY — Lilliputian Siege*
- **Size / Lines:** ~130 KB / 3,061 lines
- **Concept:** First-person 3D miniature-scale siege battle where players defend a toy city and topple a towering Wind-Up Titan.
- **Controls & Devices:** Desktop mouse + keyboard with `requestPointerLock` (cursor-lock FPS controls). Best played on desktop/laptop with a mouse.
- **Tech & Persistence:** Three.js `r128` + 2D Canvas, Tailwind CSS CDN, Google Fonts (`Fredoka`, `Inter`), Web Audio API. No `localStorage`.

### 17. Shadow Blade: 20 Trials (`shadow-blade-2-5d.html`)
- **Full Title:** *SHADOW BLADE: 20 TRIALS — 2.5D Stylish Action*
- **Size / Lines:** ~130 KB / 2,780 lines
- **Concept:** Character-action 2.5D combat game across **20 stages / 5 Acts** and **5 3D biomes** (with an Act Boss every `X-4` stage). Features **3 Devil Arms** (`Yamato`, `Ifrit`, `Alastor` via `[Q]`), **4 Styles** (`[1–4]` / `TAB`, including `Swordmaster` & `Royalguard` parry), a liquid-ink Shadow Familiar, and Sin Devil Trigger.
- **Controls & Devices:** Keyboard combat controls + touch controls supported.
- **Tech & Persistence:** Three.js `r128` + 2D Canvas HUD, Tailwind CSS CDN, Google Fonts (`Cinzel`, `Orbitron`, `Rajdhani`), Web Audio API. No `localStorage`.
