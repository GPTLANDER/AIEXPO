# Technical Architecture & Integration Guide

This document summarizes the technical makeup of all **17 standalone HTML5 projects** so the upcoming AI Expo showcase website can integrate, frame, and deploy them reliably.

---

## 1. Architecture Pattern

Every project is a **zero-build, single-file HTML5 application** (`61 KB` – `147 KB` each):
- No bundler (`webpack`, `vite`, `npm`) is required to run the individual projects.
- All game state, physics/math engines, procedural Web Audio synthesizers, and UI markup live inside each `.html` file.
- External assets are limited to **CDN libraries** and **Google Fonts**—there are no local image, audio, or JSON asset folders to break relative paths.

---

## 2. Rendering & Framework Matrix

| Stack | Projects | Count |
| :--- | :--- | :---: |
| **HTML5 2D Canvas + Vanilla JS** | `ball-magix`, `catpilla`, `math-maze`, `teddys-balloon-math`, `slingshot-football`, `webi-find-the-spider`, `retro-finger-cricket` | 7 |
| **Three.js `r128` (Global `THREE`)** | `coco-fractions`, `nekos-algebra-quest`, `prime-frog-3d`, `collision-x`, `giant-toy`, `shadow-blade-2-5d` | 6 |
| **Three.js `0.160.0` (ES Module + Import Map)** | `percent-eater-3d`, `eme-sos-pyroclasm-3d` | 2 |
| **React 18 + Babel Standalone + Three.js `r128` + UnrealBloom** | `starhunt-cosmic-explorer` | 1 |
| **DOM + Tailwind + Gemini API / Offline Bank** | `i-football-q` | 1 |

---

## 3. External Dependencies (CDNs)

When deploying online or running at an Expo booth, projects fetch the following external origins:

1. **Tailwind CSS Play CDN (`https://cdn.tailwindcss.com`)**
   - Used by **16 of 17** projects (`teddys-balloon-math.html` uses pure custom CSS).
2. **Three.js & Addons**
   - `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (7 projects)
   - `https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/...` (`EffectComposer`, `UnrealBloomPass`, `RenderPass`, `ShaderPass`, `CopyShader`, `LuminosityHighPassShader` — `starhunt-cosmic-explorer.html`)
   - `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js` (`percent-eater-3d.html`)
   - `https://unpkg.com/three@0.160.0/build/three.module.js` & `examples/jsm/` (`eme-sos-pyroclasm-3d.html`)
3. **React 18 + Babel Standalone (`unpkg.com`)**
   - `react@18/umd/react.production.min.js`, `react-dom@18/umd/react-dom.production.min.js`, `@babel/standalone/babel.min.js` (`starhunt-cosmic-explorer.html`)
4. **Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`)**
   - Used by all 17 projects for display & UI typography.
5. **Gemini API (`generativelanguage.googleapis.com`)**
   - Used optionally by `i-football-q.html` (`gemini-3-flash-preview`).

---

## 4. Client-Side Persistence (`localStorage`) Audit

All `localStorage` keys across the 17 projects were audited and are **100% uniquely namespaced**—no project overwrites another when hosted on the same origin:

| Project | `localStorage` Keys |
| :--- | :--- |
| `ball-magix.html` | `ball_magix_progress` |
| `catpilla.html` | `caterpillar_highscore` |
| `coco-fractions.html` | `mr_coco_fraction_save_v1` |
| `math-maze.html` | `math_maze_arcade_v1` |
| `nekos-algebra-quest.html` | `neko_score`, `neko_fish`, `neko_level`, `neko_high_streak` |
| `prime-frog-3d.html` | `prime_frog_3d_highscore`, `prime_frog_3d_unlocked`, `prime_frog_3d_sound` |
| `teddys-balloon-math.html` | `teddys_balloon_math_save_v1` |
| `slingshot-football.html` | `sf_stars`, `sf_score` |
| `starhunt-cosmic-explorer.html` | `starhunt_quality`, `starhunt_muted`, `starhunt_best` |
| `webi-find-the-spider.html` | `webi_save_v1` |
| `collision-x.html` | `collision_x_best` |
| `percent-eater-3d.html`, `eme-sos-pyroclasm-3d.html`, `i-football-q.html`, `retro-finger-cricket.html`, `giant-toy.html`, `shadow-blade-2-5d.html` | None (stateless per session) |

---

## 5. Audio & Browser Policy Notes

- **16 of 17** projects use the browser **Web Audio API** (`AudioContext` / `webkitAudioContext`) to synthesize sound effects and background music procedurally (zero external `.mp3`/`.wav` files). Only `i-football-q.html` has no audio engine.
- Modern browsers require a user gesture (click/tap) before `AudioContext` can unmute; all games start from a title/menu interaction, which satisfies autoplay policy.

---

## 6. Portal Website Integration Guidelines

When integrating your upcoming AI Expo website (`index.html` / portal UI):

1. **Direct Launch vs. Modal/Iframe:**
   - **Recommended:** Open projects in a **new tab (`target="_blank" rel="noopener"`)** or dedicated full-viewport launcher, especially for **Pointer Lock** games (`giant-toy.html`, `starhunt-cosmic-explorer.html`) and **WebGL 3D** titles.
   - If embedding inside an `<iframe>`, include `allow="fullscreen; pointer-lock"` (or avoid sandboxing that blocks `requestPointerLock()` and `localStorage`).
2. **CSP Headers (if configured on host):**
   - Because projects use inline `<script>`, inline `<style>`, `cdn.tailwindcss.com`, `unpkg.com`, `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, `fonts.googleapis.com`, and Babel `text/babel` (`eval`/inline compilation in `starhunt-cosmic-explorer.html`), avoid overly restrictive `script-src` CSP headers unless whitelisting those CDNs and `'unsafe-inline'` / `'unsafe-eval'`.
3. **Recommended Metadata Schema for Portal Cards:**
   - You can drive the portal cards cleanly from each project's path (`projects/<category>/<slug>.html`), category badge, engine badge (`2D Canvas`, `Three.js 3D`, `React + 3D`, `AI Trivia`), and device badge (`Desktop + Touch` vs `Desktop Recommended`).
