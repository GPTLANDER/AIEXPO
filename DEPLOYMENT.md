# Deployment & AI Expo Readiness Checklist

This checklist prepares the organized `AI_EXPO` workspace for static web deployment and live booth demonstrations.

---

## 1. Pre-Deployment Verification (Completed)

- [x] **Categorized Directory Layout:** All 17 projects organized into 4 clean folders under `public/projects/` (served at `./projects/...` by Vite).
- [x] **URL-Safe Filenames:** Removed spaces (`Prime Frog.html` → `prime-frog-3d.html`), duplicate suffixes (`slingshot_football (1).html` → `slingshot-football.html`), and inconsistent casing across all 17 files.
- [x] **Zero `localStorage` Key Collisions:** Verified every persistent game uses unique keys on the shared origin.
- [x] **Showcase Portal Integrated:** `src/App.tsx` and `src/data.ts` wire all 17 projects with bespoke covers (`public/images/covers/*.svg`), search/track filters, inline iframe preview, and fullscreen launcher; dummy projects and pass/registration forms removed.
- [x] **Documentation Suite Created:** `README.md`, `PROJECT_CATALOG.md`, `TECH_ARCHITECTURE.md`, and `DEPLOYMENT.md` are in place.

---

## 2. Static Hosting Options

Run `npm run build` to compile the single-file portal into `dist/index.html` alongside `dist/projects/...` and `dist/images/...`. Deploy `dist/` to any static host:

| Platform | Publish Directory | Notes |
| :--- | :--- | :--- |
| **GitHub Pages** | `dist/` | Relative `./projects/...` and `./images/...` paths work on subpaths too. |
| **Netlify** | `dist` (Build: `npm run build`) | Zero-config static deployment. |
| **Vercel** | `dist` (Vite preset) | Automatic Vite detection. |
| **Cloudflare Pages** | `dist` (Build: `npm run build`) | Fast global edge caching for expo attendees. |

---

## 3. Expo Booth & Device Compatibility Matrix

Use this matrix when assigning laptops, desktops, or tablets at the AI Expo:

| Compatibility Tier | Projects | Booth Hardware Recommendation |
| :--- | :--- | :--- |
| **Desktop Required / Strongly Recommended** (Pointer Lock / Complex Keys) | `giant-toy.html`, `starhunt-cosmic-explorer.html` | Laptop or desktop with **mouse + keyboard**. Pointer Lock does not work on mobile touchscreens. |
| **Desktop & Touch Friendly** (On-screen D-Pad / Tap UI) | `ball-magix.html`, `catpilla.html`, `coco-fractions.html`, `math-maze.html`, `nekos-algebra-quest.html`, `percent-eater-3d.html`, `prime-frog-3d.html`, `teddys-balloon-math.html`, `eme-sos-pyroclasm-3d.html`, `slingshot-football.html`, `webi-find-the-spider.html`, `i-football-q.html`, `retro-finger-cricket.html`, `collision-x.html`, `shadow-blade-2-5d.html` | Works on laptops, touch-screen kiosks, and tablets. |

---

## 4. Operational Risks & Mitigations for Live Expo Demos

1. **Internet Dependency (CDNs):**
   - All projects except `teddys-balloon-math.html` load Tailwind CSS, Three.js, React/Babel, or Google Fonts from public CDNs (`cdn.tailwindcss.com`, `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, `unpkg.com`, `fonts.googleapis.com`).
   - **Action:** Ensure reliable venue Wi-Fi or pre-load each tab once in the demo browser so HTTP cache retains CDN scripts. (If an offline-only booth is required later, CDN scripts can be vendored into a shared `assets/vendor/` folder.)
2. **`i-football-q.html` AI Quiz Behavior:**
   - The Gemini API key (`const apiKey = ""` at line 1823) is left blank by default for security (never commit a private API key into public client-side HTML).
   - **What happens live:** Clicking *Launch AI Quiz* attempts 3 retries (~7s delay) and then automatically loads the built-in **CURATED_QUESTIONS** offline bank with a toast notification.
   - **Optional enhancement:** Before deploying, you can either keep it on the curated bank (with optional instant fallback) or route requests through a lightweight serverless proxy (e.g., Cloudflare Worker / Netlify Function) if live Gemini generation is needed at the booth.
3. **Browser Reset Between Expo Visitors:**
   - Since 11 games save high scores/progress in `localStorage`, provide a "Reset Demo" browser profile or Incognito/Guest window at public kiosks if you want fresh progression for every visitor.

---

## 5. Next Steps (When Website Code Arrives)

Once you share the AI Expo website code (`index.html`, CSS/JS, or framework project):
1. Wire every project card/route to its normalized `./projects/<category>/<file>.html` path.
2. Add category filters (`Math Learning`, `Logic & STEM`, `Sports & AI`, `3D Action`) and device/engine badges matching `PROJECT_CATALOG.md`.
3. Verify every link returns `HTTP 200` via a local HTTP server before pushing to your static host.
