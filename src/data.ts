export type Track = "Math & AI" | "Logic & STEM" | "Sports & AI" | "3D Action";

export type EngineMode = "2D Canvas" | "Three.js 3D" | "Three.js 2.5D" | "React + 3D" | "AI Web App";

export type Project = {
  id: string;
  code: string;
  name: string;
  tagline: string;
  tracks: Track[];
  engine: EngineMode;
  device: "Desktop + Touch" | "Desktop Recommended";
  hall: string;
  zone: string;
  demoUrl: string;
  image: string;
  imageAlt: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  story: string[];
  controls: string;
  note: string;
};

export const tracks: Track[] = [
  "Math & AI",
  "Logic & STEM",
  "Sports & AI",
  "3D Action",
];

export const projects: Project[] = [
  {
    id: "i-football-q",
    code: "XP-13",
    name: "I Football Q",
    tagline: "Gemini AI football quiz engine, 3x3 Club-Nation grid, Power Blitz & GTP Scout.",
    tracks: ["Sports & AI"],
    engine: "AI Web App",
    device: "Desktop + Touch",
    hall: "Hall B · AI Arena 01",
    zone: "hall-b",
    demoUrl: "./projects/sports-ai-games/i-football-q.html",
    image: "./images/covers/i-football-q.svg",
    imageAlt: "I Football Q tactical 3x3 grid and Gemini AI trivia cover",
    stack: ["Gemini API", "Offline Question Bank", "3x3 Quiz Grid", "Tailwind CSS"],
    metrics: [
      { label: "Arenas", value: "5" },
      { label: "Categories", value: "13" },
      { label: "Tiers", value: "4" },
    ],
    story: [
      "An interactive 5-arena football intelligence platform featuring an AI Football Quiz Engine powered by Gemini, a timed Power Quiz Blitz, a 3x3 Club & Nation autocomplete Grid, Guess The Player silhouette scouting, and Build A Squad.",
      "Includes a built-in curated fallback question bank so the showcase continues working smoothly even without a live Gemini API key.",
    ],
    controls: "Tap or click across all 5 arenas; responsive layout for laptops, kiosks, and mobile.",
    note: "AI Quiz uses the built-in Matchday Question Bank automatically if no Gemini API key is configured.",
  },
  {
    id: "starhunt-cosmic-explorer",
    code: "XP-11",
    name: "Starhunt: Cosmic Explorer",
    tagline: "Weightless 3D solar system flight to discover 30 physically occluded stars.",
    tracks: ["Logic & STEM"],
    engine: "React + 3D",
    device: "Desktop Recommended",
    hall: "Hall C · Space Lab 02",
    zone: "hall-c",
    demoUrl: "./projects/logic-physics-stem/starhunt-cosmic-explorer.html",
    image: "./images/covers/starhunt-cosmic-explorer.svg",
    imageAlt: "Starhunt Cosmic Explorer ringed planet and glowing star cover",
    stack: ["React 18", "Three.js r128", "UnrealBloomPass", "Web Audio"],
    metrics: [
      { label: "Hidden Stars", value: "30" },
      { label: "Points / Star", value: "+10" },
      { label: "Post-FX", value: "Bloom" },
    ],
    story: [
      "Drift weightlessly through a living 3D solar system rendered with EffectComposer and UnrealBloomPass shaders. Search behind planets, inside shimmering rings, and around orbiting moons.",
      "Stars are physically occluded by celestial bodies — visitors must pilot around planets and adjust orbit angles to spot their glow.",
    ],
    controls: "Click viewport for Pointer Lock (or drag to look), keyboard flight controls, quality & fullscreen toggles.",
    note: "Pointer Lock works best on desktop/laptop booths with a mouse.",
  },
  {
    id: "eme-sos-pyroclasm-3d",
    code: "XP-09",
    name: "EME — SOS: Pyroclasm 3D",
    tagline: "Tactical 3D tabletop SOS with Incendiary 3x3 blasts, Fuse Dice & AI opponents.",
    tracks: ["Logic & STEM"],
    engine: "Three.js 3D",
    device: "Desktop + Touch",
    hall: "Hall B · Strategy Bay 03",
    zone: "hall-b",
    demoUrl: "./projects/logic-physics-stem/eme-sos-pyroclasm-3d.html",
    image: "./images/covers/eme-sos-pyroclasm-3d.svg",
    imageAlt: "EME SOS Pyroclasm 3D isometric tactical board cover",
    stack: ["Three.js 0.160", "OrbitControls", "AI Difficulty", "Web Audio"],
    metrics: [
      { label: "AI Levels", value: "3" },
      { label: "Modes", value: "3" },
      { label: "Cam Presets", value: "3" },
    ],
    story: [
      "A tactical 3D evolution of the classic SOS board game. Manage board heat, trigger 3x3 Incendiary AoE blasts, and drop or disarm ticking 3D Fuse Countdown Dice before detonation.",
      "Includes Easy, Med, and Hard AI opponents, Bonus Turn rules, and three instant camera perspectives.",
    ],
    controls: "Drag to orbit, scroll to zoom, [S]/[O] to swap tokens, [1][2][3] for Standard / Incendiary / Fuse modes.",
    note: "Supports both mouse OrbitControls and touch input.",
  },
  {
    id: "coco-fractions",
    code: "XP-03",
    name: "Mr. Coco Fractions",
    tagline: "3D haunted pumpkin fraction puzzles, Speed Challenge & Baron Von Fraction boss.",
    tracks: ["Math & AI"],
    engine: "Three.js 3D",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 01",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/coco-fractions.html",
    image: "./images/covers/coco-fractions.svg",
    imageAlt: "Mr. Coco 3D Fraction Puzzle Adventure cover",
    stack: ["Three.js r128", "Tailwind CSS", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Levels", value: "10" },
      { label: "Modes", value: "3" },
      { label: "Goal", value: "1 Whole" },
    ],
    story: [
      "Combine magical 3D pumpkin wedges and fraction bars to restore ONE WHOLE across 10 puzzle stages.",
      "Switch between Coco's Fraction Lab, timed Speed Challenge streaks, and Boss Battles against Baron Von Fraction.",
    ],
    controls: "Drag or tap 3D fraction pieces; includes Hint, Clear, and sound toggles.",
    note: "Progress saves locally in the browser under mr_coco_fraction_save_v1.",
  },
  {
    id: "nekos-algebra-quest",
    code: "XP-05",
    name: "Neko's Algebra Quest",
    tagline: "2.5D Japanese washitsu adventure teaching algebraic like-term combination.",
    tracks: ["Math & AI"],
    engine: "Three.js 2.5D",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 02",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/nekos-algebra-quest.html",
    image: "./images/covers/nekos-algebra-quest.svg",
    imageAlt: "Neko's Algebra Quest 2.5D washitsu room and algebra terms cover",
    stack: ["Three.js r128", "Expression Builder", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Style", value: "2.5D" },
      { label: "Focus", value: "Algebra" },
      { label: "HUD", value: "D-Pad" },
    ],
    story: [
      "Guide Neko across a serene 3D tatami room to pounce on glowing floating ema plaques containing algebraic terms.",
      "Stage collected variable chips in the Expression Builder tray to merge like terms (e.g., 4b + 6b) while keeping unlike variables separate.",
    ],
    controls: "WASD / Arrow keys, click tatami floor to move, SPACE / E to pounce, plus on-screen D-Pad.",
    note: "Tracks score, fish rewards, level, and high streak in localStorage.",
  },
  {
    id: "prime-frog-3d",
    code: "XP-07",
    name: "Prime Frog 3D",
    tagline: "Leap across 15 Rainbow Pond Realms spotting prime numbers with elemental magic.",
    tracks: ["Math & AI"],
    engine: "Three.js 3D",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 03",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/prime-frog-3d.html",
    image: "./images/covers/prime-frog-3d.svg",
    imageAlt: "Prime Frog 3D Rainbow Pond lily pads cover",
    stack: ["Three.js r128", "4 Elemental Powers", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Realms", value: "15" },
      { label: "Powers", value: "4" },
      { label: "Topic", value: "Primes" },
    ],
    story: [
      "Help Ribbit hop safely across 15 magical 3D pond realms by identifying prime numbers and dodging composite lily pad traps.",
      "Channel four elemental wand powers — Lightning, Water, Snow, and Music — with rainbow burst feedback and built-in prime rules.",
    ],
    controls: "Click/tap lily pads or press keys 1–4, press E for Wand Aura, drag water to tilt 3D camera.",
    note: "Unlocks realms and stores high scores locally.",
  },
  {
    id: "percent-eater-3d",
    code: "XP-06",
    name: "Percent Eater 3D",
    tagline: "WebGL neon 3D arena battle collecting even or odd percentage targets.",
    tracks: ["Math & AI"],
    engine: "Three.js 3D",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 04",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/percent-eater-3d.html",
    image: "./images/covers/percent-eater-3d.svg",
    imageAlt: "Percent Eater 3D WebGL neon arena cover",
    stack: ["Three.js 0.160", "ES ImportMap", "Web Audio", "Tailwind CSS"],
    metrics: [
      { label: "Durations", value: "60-120s" },
      { label: "Ages", value: "8+" },
      { label: "Engine", value: "WebGL" },
    ],
    story: [
      "A high-contrast neon 3D arena game where players race the clock to collect matching percentage targets (such as even vs. odd percentages) while avoiding -5 pt decoy numbers.",
      "Includes Quick Start (90s), configurable difficulty tiers, and instant 3D camera angle toggling.",
    ],
    controls: "WASD / Arrow keys or on-screen directional touch buttons.",
    note: "Built with Three.js 0.160.0 native ES modules.",
  },
  {
    id: "math-maze",
    code: "XP-04",
    name: "Math Maze",
    tagline: "Retro CRT arcade maze spanning Grades 1–8 across 12 stages and 4 game modes.",
    tracks: ["Math & AI"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Hall A · Arcade Bay 05",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/math-maze.html",
    image: "./images/covers/math-maze.svg",
    imageAlt: "Math Maze retro CRT arcade grid cover",
    stack: ["HTML5 Canvas", "CRT Shader CSS", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Grades", value: "1–8" },
      { label: "Stages", value: "12" },
      { label: "Modes", value: "4" },
    ],
    story: [
      "Think, navigate, calculate, and eat! Covers four curriculum tiers from basic addition & subtraction (Grades 1–2) up to integers, percentages, ratios, and algebra (Grades 7–8).",
      "Play Adventure, 90s Time Attack, fast-bug Challenge, or stress-free Practice with toggleable CRT scanlines and chiptune audio.",
    ],
    controls: "Keyboard arrows / WASD or touch swipe & D-pad controls.",
    note: "Curriculum mastery and arcade records save offline.",
  },
  {
    id: "ball-magix",
    code: "XP-01",
    name: "Ball Magix",
    tagline: "Interactive mathematics basketball shooter across 10 progressive court levels.",
    tracks: ["Math & AI"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 06",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/ball-magix.html",
    image: "./images/covers/ball-magix.svg",
    imageAlt: "Ball Magix interactive mathematics basketball cover",
    stack: ["HTML5 Canvas", "Tailwind CSS", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Levels", value: "10" },
      { label: "Input", value: "Keypad" },
      { label: "Audio", value: "Synth" },
    ],
    story: [
      "Solve rapid mental math problems on the integrated court keypad to sink basketball shots and build combo streaks across 10 unlockable court stages.",
    ],
    controls: "On-screen numeric keypad (0–9, negative sign, backspace, clear, and Shoot).",
    note: "Designed for fast mouse or touchscreen interaction.",
  },
  {
    id: "catpilla",
    code: "XP-02",
    name: "Catpilla: Forest of Numbers",
    tagline: "Arcade number-foraging adventure sharpening square numbers under the forest canopy.",
    tracks: ["Math & AI"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 07",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/catpilla.html",
    image: "./images/covers/catpilla.svg",
    imageAlt: "Catpilla Forest of Numbers caterpillar cover",
    stack: ["HTML5 Canvas", "Tailwind CSS", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Controls", value: "D-Pad" },
      { label: "Focus", value: "Squares" },
      { label: "Save", value: "Offline" },
    ],
    story: [
      "Guide the caterpillar through the Forest of Numbers, collecting target square values to unlock higher stages while avoiding wrong numbers.",
    ],
    controls: "Arrow keys / WASD or on-screen directional buttons.",
    note: "High scores persist locally in caterpillar_highscore.",
  },
  {
    id: "teddys-balloon-math",
    code: "XP-08",
    name: "Teddy's Balloon Math",
    tagline: "20-level whimsical multiplication adventure with virtual joystick & Practice mode.",
    tracks: ["Math & AI"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Hall A · Math Bay 08",
    zone: "hall-a",
    demoUrl: "./projects/math-learning/teddys-balloon-math.html",
    image: "./images/covers/teddys-balloon-math.svg",
    imageAlt: "Teddy's Balloon Math multiplication balloons cover",
    stack: ["HTML5 Canvas", "Pure Custom CSS", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Levels", value: "20" },
      { label: "Modes", value: "2" },
      { label: "CSS Deps", value: "Zero" },
    ],
    story: [
      "Teddy floats with a multiplication prompt overhead — bump into matching answer balloons to grow a bouquet and clear 20 levels, or switch to Practice mode with infinite hearts.",
    ],
    controls: "WASD / Arrow keys or on-screen virtual touch joystick.",
    note: "Runs with zero external CSS framework dependencies.",
  },
  {
    id: "slingshot-football",
    code: "XP-10",
    name: "Slingshot Football",
    tagline: "10 progressive 2D physics lessons in projectile motion, launch angles & force.",
    tracks: ["Logic & STEM"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Courtyard · Physics 01",
    zone: "courtyard",
    demoUrl: "./projects/logic-physics-stem/slingshot-football.html",
    image: "./images/covers/slingshot-football.svg",
    imageAlt: "Slingshot Football 2D projectile trajectory cover",
    stack: ["HTML5 Canvas", "2D Kinematics", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Lessons", value: "10" },
      { label: "Topics", value: "Angles" },
      { label: "Rating", value: "Stars" },
    ],
    story: [
      "Pull back, aim, and launch the football across 10 progressive physics campaign stages that turn motion, angles, and applied force into intuitive visual mechanics.",
    ],
    controls: "Click-and-drag or touch-and-drag slingshot aiming.",
    note: "Tracks campaign stars and scores in browser storage.",
  },
  {
    id: "webi-find-the-spider",
    code: "XP-12",
    name: "Webi — Find the Spider",
    tagline: "Structural graph-cut logic puzzle: reveal the spider with the fewest silk cuts.",
    tracks: ["Logic & STEM"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Hall B · Logic Bay 04",
    zone: "hall-b",
    demoUrl: "./projects/logic-physics-stem/webi-find-the-spider.html",
    image: "./images/covers/webi-find-the-spider.svg",
    imageAlt: "Webi Find the Spider structural graph puzzle cover",
    stack: ["HTML5 Canvas", "Graph Logic", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Web Levels", value: "13" },
      { label: "Modes", value: "4" },
      { label: "Stars", value: "3-Star" },
    ],
    story: [
      "Think before you snip! Sever structural web strands in the fewest possible cuts to reveal the hidden spider while balancing Silk Gold (+50) and Elastic Venom (-1) hazards.",
      "Includes Classic Mode, Daily Web (+100 bonus), Time Attack, Webi Kids guided mode, Undo, Hints, and Forest Achievements.",
    ],
    controls: "Click or tap silk strands to cut; supports Undo and Hint tools.",
    note: "Full progress and achievements save in webi_save_v1.",
  },
  {
    id: "retro-finger-cricket",
    code: "XP-14",
    name: "Retro Finger Cricket",
    tagline: "8-bit arcade hand cricket featuring coin toss, 1P vs AI Bot & 2P Pass & Play.",
    tracks: ["Sports & AI"],
    engine: "2D Canvas",
    device: "Desktop + Touch",
    hall: "Hall B · Arcade Bay 02",
    zone: "hall-b",
    demoUrl: "./projects/sports-ai-games/retro-finger-cricket.html",
    image: "./images/covers/retro-finger-cricket.svg",
    imageAlt: "Retro Finger Cricket 8-bit scoreboard cover",
    stack: ["HTML5 Canvas", "AI Bot (3 Tiers)", "8-Bit Web Audio", "Tailwind CSS"],
    metrics: [
      { label: "AI Tiers", value: "3" },
      { label: "Players", value: "1P / 2P" },
      { label: "Calls", value: "0–6" },
    ],
    story: [
      "Classic schoolyard finger cricket reimagined in crisp 8-bit arcade style — complete with official coin toss, innings target chases, Easy/Med/Hard AI bot, and hidden-input 2-player Pass & Play.",
    ],
    controls: "Tap or click 0–6 finger call buttons.",
    note: "Great head-to-head booth demo for two visitors.",
  },
  {
    id: "collision-x",
    code: "XP-15",
    name: "Collision X",
    tagline: "3D open-intersection vehicular stunt, drift & chain-reaction demolition sandbox.",
    tracks: ["3D Action"],
    engine: "Three.js 3D",
    device: "Desktop + Touch",
    hall: "Courtyard · 3D Arena 02",
    zone: "courtyard",
    demoUrl: "./projects/action-arcade-3d/collision-x.html",
    image: "./images/covers/collision-x.svg",
    imageAlt: "Collision X 3D arcade car stunt arena cover",
    stack: ["Three.js r128", "2D HUD Canvas", "Web Audio", "LocalStorage"],
    metrics: [
      { label: "Cameras", value: "4" },
      { label: "Mode", value: "Sandbox" },
      { label: "Touch", value: "Built-in" },
    ],
    story: [
      "No timer — pure open-intersection 3D arcade chaos. Hit stunt ramps, trigger chain-reaction explosions, smash heavy rigs, collect road tokens, and swap between Chase, High, Hood, and Top cameras.",
    ],
    controls: "Keyboard driving/drift/nitro or toggleable on-screen TOUCH arcade controls.",
    note: "Best carnage score persists in collision_x_best.",
  },
  {
    id: "giant-toy",
    code: "XP-16",
    name: "Giant Toy: Lilliputian Siege",
    tagline: "First-person 3D miniature-city defense against a towering Wind-Up Titan.",
    tracks: ["3D Action"],
    engine: "Three.js 3D",
    device: "Desktop Recommended",
    hall: "Hall C · 3D Showcase 01",
    zone: "hall-c",
    demoUrl: "./projects/action-arcade-3d/giant-toy.html",
    image: "./images/covers/giant-toy.svg",
    imageAlt: "Giant Toy Lilliputian Siege first-person reticle cover",
    stack: ["Three.js r128", "Pointer Lock FPS", "Web Audio", "Tailwind CSS"],
    metrics: [
      { label: "View", value: "First-Person" },
      { label: "Boss", value: "Titan" },
      { label: "Audio", value: "Synth" },
    ],
    story: [
      "Step into a miniature crafted city under siege and battle a colossal Wind-Up Titan in real-time 3D WebGL until it winds down and topples.",
    ],
    controls: "Mouse look (Pointer Lock) + keyboard movement and combat controls.",
    note: "Recommended for desktop/laptop booths with mouse & keyboard.",
  },
  {
    id: "shadow-blade-2-5d",
    code: "XP-17",
    name: "Shadow Blade: 20 Trials",
    tagline: "2.5D stylish action across 20 stages, 5 biomes, 3 Devil Arms & 4 combat styles.",
    tracks: ["3D Action"],
    engine: "Three.js 2.5D",
    device: "Desktop + Touch",
    hall: "Hall C · 3D Showcase 02",
    zone: "hall-c",
    demoUrl: "./projects/action-arcade-3d/shadow-blade-2-5d.html",
    image: "./images/covers/shadow-blade-2-5d.svg",
    imageAlt: "Shadow Blade 2.5D katana slash crimson moon cover",
    stack: ["Three.js r128", "2.5D Combat", "Web Audio", "Tailwind CSS"],
    metrics: [
      { label: "Trials", value: "20" },
      { label: "Acts/Biomes", value: "5" },
      { label: "Weapons", value: "3" },
    ],
    story: [
      "Master 3 Devil Arms (Yamato, Ifrit, Alastor), switch 4 combat Styles on the fly, parry with Royalguard, summon a liquid-ink Shadow Familiar, and face Act Bosses every X-4 stage.",
    ],
    controls: "[Q] switch Devil Arm, [1–4 / TAB] switch Style, keyboard + touch combat controls.",
    note: "Includes built-in 20-stage trial selector and stylish control manual.",
  },
];

export const trackDetails: {
  id: Track;
  index: string;
  title: string;
  line: string;
  focus: string;
  highlights: string;
}[] = [
  {
    id: "Math & AI",
    index: "01",
    title: "Math & Curriculum AI",
    line: "Interactive 2D and 3D learning worlds turning arithmetic, fractions, primes, percentages, and algebra into play.",
    focus: "Immediate visual feedback, progressive multi-level mastery, and offline browser persistence.",
    highlights: "Ball Magix, Catpilla, Mr. Coco Fractions, Math Maze, Neko's Algebra Quest, Percent Eater 3D, Prime Frog 3D, Teddy's Balloon Math.",
  },
  {
    id: "Logic & STEM",
    index: "02",
    title: "Logic, Physics & Space STEM",
    line: "Tactical 3D strategy, projectile kinematics, graph-cut optimization, and solar system exploration.",
    focus: "Hands-on experimentation with angles, force vectors, minimal cuts, tactical AI, and 3D celestial occlusion.",
    highlights: "EME — SOS: Pyroclasm 3D, Slingshot Football, Starhunt: Cosmic Explorer, Webi — Find the Spider.",
  },
  {
    id: "Sports & AI",
    index: "03",
    title: "Sports Intelligence & Arcade",
    line: "Generative AI sports trivia paired with classic schoolyard strategy reimagined in 8-bit arcade style.",
    focus: "Gemini-powered trivia generation with curated fallback banks and multi-tier AI opponent bots.",
    highlights: "I Football Q (5 arenas + Gemini AI engine) and Retro Finger Cricket (1P AI Bot & 2P Pass & Play).",
  },
  {
    id: "3D Action",
    index: "04",
    title: "3D WebGL Action & Sandboxes",
    line: "Real-time Three.js combat, first-person siege defense, and physics-driven vehicular stunt arenas.",
    focus: "Zero-install browser 3D rendering, synthesized Web Audio, and multi-camera / multi-style game loops.",
    highlights: "Collision X, Giant Toy: Lilliputian Siege, Shadow Blade: 20 Trials.",
  },
];

export const schedule: Record<
  1 | 2,
  { time: string; title: string; place: string; kind: string }[]
> = {
  1: [
    { time: "08:30", title: "Gates open & school-group arrival", place: "Main Gate", kind: "Open" },
    { time: "09:30", title: "Inauguration — Invent. Create. Inspire.", place: "Arena", kind: "Talk" },
    { time: "10:00", title: "ISRO exhibition & interactive AI booths open", place: "Hall C & Labs", kind: "Open" },
    { time: "10:45", title: "Math & STEM interactive arcade showcase", place: "Hall A", kind: "Showcase" },
    { time: "12:30", title: "Lunch and open floor exploration", place: "Canteen & Hall D", kind: "Break" },
    { time: "14:00", title: "Live AI & 3D WebGL project walkthroughs", place: "Hall B", kind: "Demo" },
    { time: "15:15", title: "College lightning talks — six talks, eight minutes each", place: "Arena", kind: "Talk" },
    { time: "16:30", title: "Physics & 3D Action spotlight sessions", place: "Courtyard", kind: "Showcase" },
    { time: "18:00", title: "Floor closes", place: "All halls", kind: "Close" },
  ],
  2: [
    { time: "09:00", title: "Gates open", place: "Main Gate", kind: "Open" },
    { time: "09:30", title: "Interactive challenge finals & head-to-head demos", place: "Hall A & B", kind: "Showcase" },
    { time: "11:00", title: "Department & college open house", place: "Hall D", kind: "Open" },
    { time: "12:15", title: "Community lunch", place: "Canteen", kind: "Break" },
    { time: "13:30", title: "Student hands-on playtest & STEM circle", place: "Hall A", kind: "Workshop" },
    { time: "15:15", title: "Jury conversation & creator Q&A", place: "Arena", kind: "Talk" },
    { time: "16:30", title: "Awards & closing recognition", place: "Arena", kind: "Award" },
    { time: "17:15", title: "Closing. Floor stays open until 18:30 for families.", place: "Grounds", kind: "Close" },
  ],
};

export const zones = [
  {
    id: "hall-a",
    code: "A",
    name: "Hall A",
    title: "Math & Curriculum Arcade",
    note: "Eight interactive 2D and 3D math games covering arithmetic, squares, fractions, primes, percentages, and algebra.",
  },
  {
    id: "hall-b",
    code: "B",
    name: "Hall B",
    title: "AI, Strategy & Sports",
    note: "Home to Gemini-powered I Football Q, 3D tactical SOS Pyroclasm, Webi graph logic, and 8-bit Finger Cricket.",
  },
  {
    id: "hall-c",
    code: "C",
    name: "Hall C",
    title: "ISRO & 3D Action Lab",
    note: "Mission models from ISRO alongside desktop-grade 3D showcases: Starhunt Cosmic Explorer, Giant Toy, and Shadow Blade.",
  },
  {
    id: "courtyard",
    code: "Y",
    name: "Courtyard",
    title: "Physics & Stunt Arena",
    note: "High-energy interactive demonstrations including Slingshot Football kinematics and Collision X 3D.",
  },
  {
    id: "hall-d",
    code: "D",
    name: "Hall D",
    title: "Departments & Colleges",
    note: "Invited government departments and engineering colleges hosting live demonstrations and mentoring desks.",
  },
  {
    id: "arena",
    code: "S",
    name: "Arena",
    title: "Main Stage",
    note: "Inauguration, lightning talks, creator Q&A, and closing awards.",
  },
];

export const departments = [
  {
    name: "Agriculture Development & Farmers' Welfare",
    show: "Spice-clinic desk and soil cards for high-range growers.",
  },
  {
    name: "Kerala Forest & Wildlife",
    show: "Conservation sensors and corridor monitoring insights.",
  },
  {
    name: "Suchitwa Mission",
    show: "School waste-audit kit and circular recovery demonstrations.",
  },
  {
    name: "Kudumbashree",
    show: "Livelihood machines from neighbourhood groups — live on the floor.",
  },
  {
    name: "KSEB",
    show: "Rooftop solar basics and practical safety standards.",
  },
  {
    name: "KSCSTE",
    show: "Young scientist schemes and project documentation guidance.",
  },
];

export const colleges = [
  { name: "Government Engineering College, Idukki", show: "Final-year demos and a mentor corner for school teams." },
  { name: "Marian College, Kuttikkanam", show: "Data projects from the high range, including a rainfall notebook." },
  { name: "Mar Baselios Christian College of Engineering & Technology, Peermade", show: "Field instruments and a bring-your-board clinic." },
  { name: "Rajiv Gandhi Institute of Technology, Kottayam", show: "Six lightning talks on day one, then a stall." },
  { name: "St. Joseph's College of Engineering and Technology, Palai", show: "Assistive prototypes and a soldering bench." },
];

export const EVENT_START = Date.parse("2026-11-27T09:00:00+05:30");
