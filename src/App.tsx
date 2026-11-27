import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "./utils/cn";
import {
  EVENT_START,
  colleges,
  departments,
  projects,
  schedule,
  trackDetails,
  tracks,
  zones,
  type EngineMode,
  type Track,
} from "./data";

const navLinks = [
  { href: "#festival", id: "festival", label: "Festival" },
  { href: "#exhibits", id: "exhibits", label: "Projects" },
  { href: "#tracks", id: "tracks", label: "Tracks" },
  { href: "#schedule", id: "schedule", label: "Schedule" },
  { href: "#venue", id: "venue", label: "Venue" },
];

const EVENT_END = Date.parse("2026-11-28T18:30:00+05:30");

function istClock(now: number) {
  return new Date(now).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function parts(diff: number) {
  const safe = Math.max(0, diff);
  return {
    days: Math.floor(safe / 86400000),
    hours: Math.floor(safe / 3600000) % 24,
    minutes: Math.floor(safe / 60000) % 60,
    seconds: Math.floor(safe / 1000) % 60,
  };
}

function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const gid = useId().replace(/:/g, "");
  const light = tone === "light";
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="8" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff8a1a" />
            <stop offset="1" stopColor="#c81010" />
          </linearGradient>
        </defs>
        <path fill={`url(#${gid})`} d="M24 2.5 42 12.5v21L24 45.5 6 33.5v-21L24 2.5Z" />
        <path fill="#fff" d="M15 13.5h18.2v5.1h-6.4V34h-5.4V18.6H15V13.5Z" />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-display text-[1.45rem] tracking-[0.04em] sm:text-[1.65rem]", light ? "text-white" : "text-ink")}>
          TINKER<span className={light ? "text-[#ffb089]" : "text-ember"}>TODZ</span>
        </span>
        <span className={cn("mt-1 block font-mono text-[9px] tracking-[0.22em]", light ? "text-white/70" : "text-ink/55")}>
          AI · STEAM · ROBOTICS
        </span>
      </span>
    </span>
  );
}

function Icon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true as const,
  };
  if (name === "menu") {
    return (
      <svg {...common}>
        <path d="M4 7h16M4 12h16M4 17h10" />
      </svg>
    );
  }
  if (name === "close") {
    return (
      <svg {...common}>
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    );
  }
  if (name === "search") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16.5 20 20.5" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    );
  }
  if (name === "cal") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M8 3.5V7M16 3.5V7M3.5 10h17" />
      </svg>
    );
  }
  if (name === "flask") {
    return (
      <svg {...common}>
        <path d="M9 3h6M10 3v6.2L5.2 18a2.4 2.4 0 0 0 2.1 3.5h9.4a2.4 2.4 0 0 0 2.1-3.5L14 9.2V3" />
      </svg>
    );
  }
  if (name === "gear") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3V20.5M4.8 6.8l1.6 1.6M17.6 15.6l1.6 1.6M3.5 12h2.2M18.3 12h2.2M4.8 17.2l1.6-1.6M17.6 8.4l1.6-1.6" />
      </svg>
    );
  }
  if (name === "store") {
    return (
      <svg {...common}>
        <path d="M4 10.5 6 4.5h12l2 6" />
        <path d="M4 10.5h16v8.5H4z" />
        <path d="M9 19v-4.5h6V19" />
      </svg>
    );
  }
  if (name === "play") {
    return (
      <svg {...common}>
        <polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function engineClass(engine: EngineMode) {
  if (engine === "AI Web App") return "bg-moss text-white";
  if (engine === "Three.js 3D" || engine === "React + 3D") return "bg-ember-deep text-white";
  if (engine === "Three.js 2.5D") return "bg-ink text-white";
  return "bg-white/95 text-ink";
}

export default function App() {
  const [now, setNow] = useState(() => Date.now());
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("festival");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Track | "All">("All");
  const [sort, setSort] = useState<"featured" | "name" | "3d">("featured");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [inlinePreview, setInlinePreview] = useState(false);
  const [day, setDay] = useState<1 | 2>(1);
  const [zone, setZone] = useState("hall-a");
  const [trackOpen, setTrackOpen] = useState(0);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["festival", "exhibits", "tracks", "schedule", "venue"];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash.startsWith("exhibit-")) {
        const id = hash.slice("exhibit-".length);
        if (projects.some((project) => project.id === id)) {
          setActiveId(id);
          setInlinePreview(false);
        }
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeId || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId, menuOpen]);

  useEffect(() => {
    if (activeId) closeRef.current?.focus();
  }, [activeId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (event.key === "Escape") {
        setMenuOpen(false);
        setActiveId(null);
        setInlinePreview(false);
        if (window.location.hash.startsWith("#exhibit-")) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        returnFocus.current?.focus();
        return;
      }
      if (typing || !activeId) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const index = projects.findIndex((project) => project.id === activeId);
        if (index < 0) return;
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const next = projects[(index + dir + projects.length) % projects.length];
        setActiveId(next.id);
        setInlinePreview(false);
        history.replaceState(null, "", `#exhibit-${next.id}`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  const countdown = parts(EVENT_START - now);
  const floorOpen = now >= EVENT_START && now <= EVENT_END;
  const floorClosed = now > EVENT_END;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = projects.filter((project) => {
      const catOk = category === "All" || project.tracks.includes(category);
      const blob = [
        project.name,
        project.tagline,
        project.engine,
        project.device,
        project.code,
        project.hall,
        ...project.stack,
        ...project.tracks,
      ]
        .join(" ")
        .toLowerCase();
      return catOk && (!q || blob.includes(q));
    });
    if (sort === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "3d") {
      const rank = (engine: EngineMode) =>
        engine === "Three.js 3D" || engine === "React + 3D" ? 0 : engine === "Three.js 2.5D" ? 1 : engine === "AI Web App" ? 2 : 3;
      list = [...list].sort((a, b) => rank(a.engine) - rank(b.engine));
    }
    return list;
  }, [query, category, sort]);

  const editorial = category === "All" && query.trim() === "" && sort === "featured";
  const active = projects.find((project) => project.id === activeId) ?? null;

  function openProject(id: string) {
    returnFocus.current = document.activeElement as HTMLElement;
    setActiveId(id);
    setInlinePreview(false);
    setCopied(false);
    setMenuOpen(false);
    history.replaceState(null, "", `#exhibit-${id}`);
  }

  function closeProject() {
    setActiveId(null);
    setInlinePreview(false);
    if (window.location.hash.startsWith("#exhibit-")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    returnFocus.current?.focus();
  }

  function scrollToSection(id: string) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const selectedZone = zones.find((item) => item.id === zone) ?? zones[0];
  const zoneProjects = projects.filter((project) => project.zone === zone);
  const activeTrack = trackDetails[trackOpen];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="grain" aria-hidden="true" />
      <a
        href="#exhibits"
        className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white focus:translate-y-0"
      >
        Skip to interactive projects
      </a>

      <header
        className={cn(
          "sticky top-0 z-40 border-b transition",
          scrolled ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper/80 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="min-w-0 rounded-md"
            aria-label="Xplora home"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Logo />
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Festival">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  activeSection === link.id ? "bg-ink text-white" : "text-ink-soft hover:bg-white hover:text-ink",
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[11px] tracking-wider text-ink-soft xl:inline">{istClock(now)} IST</span>
            <button
              type="button"
              onClick={() => scrollToSection("exhibits")}
              className="hidden h-11 items-center gap-2 rounded-full bg-ember-deep px-4 text-sm font-semibold text-white transition hover:bg-ink sm:inline-flex"
            >
              <span>17 Live Projects</span>
              <Icon name="arrow" />
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper px-5 py-4 lg:hidden">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <nav className="mt-8 flex flex-col" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-4"
              >
                <span className="font-display text-5xl tracking-wide">{link.label}</span>
                <span className="font-mono text-xs text-ink/40">0{index + 1}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => scrollToSection("exhibits")}
            className="mt-8 h-12 rounded-full bg-ember-deep text-base font-semibold text-white"
          >
            Explore 17 Live Projects
          </button>
        </div>
      )}

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-32 -top-16 h-24 w-[22rem] -rotate-[38deg] bg-gradient-to-r from-[#ff6a1a] to-[#e10600]" />
          <div className="pointer-events-none absolute -right-16 top-16 hidden h-12 w-56 rotate-[28deg] bg-gradient-to-r from-[#ff8a1a] to-[#e23b0c] sm:block" />
          <div className="pointer-events-none absolute -bottom-20 -right-16 h-28 w-72 rotate-[18deg] bg-gradient-to-r from-[#c81010] to-[#ff7a1a]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-6 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-16 lg:pt-4">
            <div className="relative z-10 lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">TINKERTODZ PRESENTS</p>
              <h1 className="mt-3 font-display leading-[0.8] text-ink">
                <span className="block text-[clamp(4.7rem,17vw,8.6rem)]">
                  <span className="relative inline-block">
                    X
                    <span className="slash pointer-events-none absolute left-[-8%] top-[46%] h-[0.11em] w-[124%] rounded-full bg-gradient-to-r from-[#ff2a1a] to-[#ff8a1a] shadow-[0_8px_18px_rgba(255,60,20,0.35)]" />
                  </span>
                  PLORA
                </span>
                <span className="mt-1 block origin-left -skew-x-6 bg-gradient-to-br from-[#e4450c] via-[#c81010] to-[#8e0e0c] bg-clip-text text-[clamp(3.6rem,13vw,6.6rem)] text-transparent">
                  2K26
                </span>
              </h1>
              <div className="mt-4 flex items-center gap-3">
                <span className="h-px w-8 bg-ember" />
                <p className="font-mono text-[10px] tracking-[0.22em] text-ink/70 sm:text-[11px] sm:tracking-[0.28em]">
                  THE GRAND INNOVATION FESTIVAL
                </p>
                <span className="hidden h-px w-8 bg-ember sm:block" />
              </div>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                17 live interactive AI, math, physics, and 3D WebGL experiences ready to launch directly in your browser — showcasing TinkerTodz’s science, AI &amp; robotics festival in Thodupuzha alongside the ISRO exhibition.
              </p>
              <p className="mt-5 inline-block max-w-full rounded-2xl bg-gradient-to-r from-[#9f120c] via-[#c4270d] to-[#d4380c] px-3 py-2.5 font-display text-[clamp(1.15rem,4.4vw,2.15rem)] leading-[0.95] tracking-wide text-white shadow-[0_14px_30px_rgba(200,30,10,0.22)] sm:px-5">
                SCIENCE, AI &amp; ROBOTICS EXPO
              </p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                {[
                  ["flask", "17 Live browser demos"],
                  ["gear", "Exhibition by ISRO"],
                  ["store", "Govt & college stalls"],
                ].map(([icon, label]) => (
                  <li key={label} className="flex min-w-0 items-center gap-2 rounded-2xl border border-line bg-white/80 px-3 py-2.5 text-sm font-semibold leading-snug">
                    <span className="shrink-0 text-ember-deep">
                      <Icon name={icon} />
                    </span>
                    <span className="min-w-0">{label}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#c4270d] px-4 py-3 text-white">
                  <Icon name="cal" />
                  <div>
                    <p className="font-display text-3xl leading-[0.9]">27 &amp; 28 NOV 2026</p>
                    <p className="mt-1 text-xs text-white/85">Friday and Saturday · gates 08:30</p>
                  </div>
                </div>
                <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
                  <span className="text-ember-deep">
                    <Icon name="pin" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.7rem] leading-[0.9] sm:text-3xl">VIMALA PUBLIC SCHOOL</p>
                    <p className="mt-1 text-sm text-ink-soft">Thodupuzha East P.O., Idukki District, Kerala</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#exhibits"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-ember-deep"
                >
                  Explore all 17 projects
                  <Icon name="arrow" />
                </a>
                <a
                  href="#tracks"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 bg-white px-5 text-sm font-semibold transition hover:border-ink"
                >
                  Browse 4 tracks
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {projects.slice(0, 5).map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => openProject(project.id)}
                      className="h-11 w-11 overflow-hidden rounded-full border-2 border-paper bg-ink"
                      aria-label={`Open ${project.name}`}
                    >
                      <img src={project.image} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
                <p className="max-w-[18rem] text-sm leading-snug text-ink-soft">
                  17 interactive AI, math, physics &amp; 3D WebGL demos — click any project to play live.
                </p>
              </div>
            </div>

            <div className="relative isolate bg-paper lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <img
                  src="./images/hero-robot.jpg"
                  alt="White humanoid robot with an amber visor, the festival host"
                  className="mx-auto h-[300px] w-full object-contain object-bottom mix-blend-multiply [mask-image:linear-gradient(to_bottom,black_72%,transparent_98%)] sm:h-[400px] lg:h-[520px]"
                />
              </div>
              <div className="relative z-10 -mt-4 rounded-3xl border border-line bg-white p-4 shadow-[0_18px_50px_rgba(20,18,16,0.08)] sm:p-5">
                {floorClosed ? (
                  <p className="font-display text-3xl leading-none">The 2026 floor has closed. All 17 live projects remain playable.</p>
                ) : floorOpen ? (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] text-ember-deep">FLOOR STATUS</p>
                    <p className="mt-1 font-display text-4xl leading-none">Gates are open</p>
                    <p className="mt-1 text-sm text-ink-soft">Until 18:30 IST on 28 November.</p>
                  </div>
                ) : (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] text-ember-deep">GATES OPEN IN</p>
                    <div className="mt-3 grid grid-cols-4 gap-2">
                      {[
                        ["Days", countdown.days],
                        ["Hours", countdown.hours],
                        ["Min", countdown.minutes],
                        ["Sec", countdown.seconds],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl bg-paper px-1 py-2 text-center">
                          <p className="font-display text-2xl leading-none sm:text-4xl">{String(value).padStart(2, "0")}</p>
                          <p className="mt-1 font-mono text-[10px] tracking-wider text-ink-soft">{label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-ink-soft">27 November 2026 · 09:00 IST · Vimala Public School</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="marquee overflow-hidden bg-ink text-white">
          <div className="marquee-track py-3">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {[
                  "17 Live AI & STEM Demos",
                  "Three.js 3D & 2.5D Worlds",
                  "Gemini AI Quiz Arena",
                  "Exhibition by ISRO",
                  "2D Physics & Graph Logic",
                  "Govt & College Stalls",
                  "Invent. Create. Inspire.",
                ].map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center font-display text-xl tracking-[0.14em]">
                    <span className="px-4">{item}</span>
                    <span className="text-ember">●</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="festival" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">01 — THE FESTIVAL</p>
              <h2 className="mt-2 font-display text-5xl leading-[0.9] sm:text-7xl">Built to play, not just display.</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Xplora 2K26 is TinkerTodz’s interactive showcase where every project runs live in the browser — from Gemini-powered sports trivia and 3D WebGL action arenas to hands-on math, fraction, algebra, and physics simulations.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Browse the 17 projects below, filter by track or rendering engine, inspect each technical brief, or launch any application fullscreen with zero installation.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
                {[
                  ["17", "Live projects"],
                  ["4", "Expo tracks"],
                  ["9", "3D / 2.5D apps"],
                  ["27–28", "Nov 2026"],
                ].map(([value, label]) => (
                  <div key={label} className="bg-white px-4 py-4">
                    <dt className="font-display text-3xl leading-none">{value}</dt>
                    <dd className="mt-1 text-sm text-ink-soft">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <figure className="col-span-2 overflow-hidden rounded-3xl">
                <img src="./images/tea.jpg" alt="Mist over tea plantations in the high ranges of Kerala" className="h-56 w-full object-cover sm:h-72" />
              </figure>
              <button
                type="button"
                onClick={() => openProject("starhunt-cosmic-explorer")}
                className="group relative h-full min-h-40 overflow-hidden rounded-2xl bg-ink text-left sm:min-h-48"
              >
                <img
                  src="./images/covers/starhunt-cosmic-explorer.svg"
                  alt="Starhunt Cosmic Explorer preview"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 text-white">
                  <span className="block font-mono text-[10px] tracking-widest text-[#ffb089]">XP-11 · FEATURED 3D</span>
                  <span className="font-display text-2xl leading-none">Starhunt</span>
                </span>
              </button>
              <div className="flex min-h-40 flex-col justify-end rounded-2xl bg-ink p-4 text-white sm:min-h-48">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#ffb089]">IDUKKI · ONLINE + FLOOR</p>
                <p className="mt-2 font-display text-[1.7rem] leading-[0.9] sm:text-4xl">17 apps. Zero installs. Switched on.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="exhibits" className="border-t border-line bg-white/40 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">02 — AI EXPO PROJECTS</p>
                <h2 className="mt-2 font-display text-5xl leading-[0.9] sm:text-7xl">All 17 projects, ready to launch.</h2>
                <p className="mt-4 text-lg text-ink-soft">
                  Every exhibit is a self-contained interactive web application. Open a brief to preview inline or launch fullscreen directly in a new tab.
                </p>
              </div>
              <p className="font-display text-6xl leading-none text-ink/10 lg:text-8xl">{String(projects.length).padStart(2, "0")}</p>
            </div>

            <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openProject(project.id)}
                  className="shrink-0 rounded-full border border-line bg-white px-3 py-2 font-mono text-xs transition hover:border-ember hover:text-ember-deep"
                >
                  {project.code} {project.name}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-3xl border border-line bg-paper p-3 sm:p-4 lg:sticky lg:top-[72px] lg:z-30 lg:bg-paper/95 lg:backdrop-blur">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <form
                  role="search"
                  className="relative min-w-0 flex-1"
                  onSubmit={(event) => {
                    event.preventDefault();
                    document.getElementById("exhibit-grid")?.focus();
                  }}
                >
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40">
                    <Icon name="search" />
                  </span>
                  <label htmlFor="exhibit-search" className="sr-only">
                    Search projects
                  </label>
                  <input
                    id="exhibit-search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search project, engine (Three.js, Canvas), or topic (math, AI, physics)"
                    className="h-12 w-full rounded-2xl border border-line bg-white pl-11 pr-4 text-base outline-none placeholder:text-ink/35"
                  />
                </form>
                <div className="flex flex-wrap gap-1" role="group" aria-label="Sort projects">
                  {(
                    [
                      ["featured", "Featured"],
                      ["3d", "3D First"],
                      ["name", "A–Z"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSort(id)}
                      className={cn(
                        "h-10 rounded-full px-3 text-sm font-medium",
                        sort === id ? "bg-ink text-white" : "bg-white text-ink-soft",
                      )}
                      aria-pressed={sort === id}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by track">
                {(["All", ...tracks] as const).map((item) => {
                  const count = item === "All" ? projects.length : projects.filter((project) => project.tracks.includes(item)).length;
                  const on = category === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      aria-pressed={on}
                      className={cn(
                        "shrink-0 rounded-full border px-3 py-2 text-sm font-medium",
                        on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:text-ink",
                      )}
                    >
                      {item} <span className={on ? "text-white/70" : "text-ink/40"}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
              Showing {filtered.length} of {projects.length} interactive projects
              {query.trim() ? ` for “${query.trim()}”` : ""}.
            </p>

            {filtered.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
                <p className="font-display text-4xl">No matching projects.</p>
                <p className="mt-2 text-ink-soft">Try another track, engine keyword, or clear the search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                    setSort("featured");
                  }}
                  className="mt-5 h-11 rounded-full bg-ink px-5 text-sm font-semibold text-white"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div id="exhibit-grid" tabIndex={-1} className="mt-5 grid grid-cols-1 gap-4 outline-none md:grid-cols-2 lg:grid-cols-12">
                {filtered.map((project, index) => {
                  const feature = editorial && index === 0;
                  const side = editorial && index === 1;
                  return (
                    <article
                      key={project.id}
                      className={cn(
                        "group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_16px_40px_rgba(20,18,16,0.04)] transition hover:-translate-y-0.5 hover:border-ember/60 hover:shadow-[0_22px_50px_rgba(20,18,16,0.08)]",
                        feature ? "md:col-span-2 lg:col-span-7" : side ? "lg:col-span-5" : "lg:col-span-4",
                      )}
                    >
                      <button type="button" onClick={() => openProject(project.id)} className="block text-left">
                        <div className={cn("grid", feature && "md:grid-cols-2")}>
                          <div className={cn("relative overflow-hidden bg-ink", feature ? "min-h-[220px] md:min-h-[320px]" : "aspect-[16/10]")}>
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                            />
                            <span className={cn("absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold", engineClass(project.engine))}>
                              {project.engine}
                            </span>
                          </div>
                          <div className="p-5">
                            <p className="font-mono text-[11px] tracking-[0.16em] text-ember-deep">
                              {project.code} · {project.tracks.join(" / ")}
                            </p>
                            <h3 className="mt-1 font-display text-4xl leading-none">{project.name}</h3>
                            <p className={cn("mt-2 text-sm leading-relaxed text-ink-soft", feature ? "line-clamp-4" : "line-clamp-2")}>
                              {feature ? project.story[0] : project.tagline}
                            </p>
                            <p className="mt-3 text-xs font-medium text-ink-soft">
                              {project.device} · Built by students of Vimala Public School
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-ink/50">{project.hall}</p>
                          </div>
                        </div>
                      </button>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-ember-deep px-4 text-sm font-semibold text-white transition hover:bg-ink"
                        >
                          <Icon name="play" />
                          <span>Launch Demo</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => openProject(project.id)}
                          className="inline-flex h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-medium transition hover:border-ink hover:bg-white"
                        >
                          Project Brief
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section id="tracks" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">03 — PROJECT TRACKS</p>
          <div className="mt-2 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl font-display text-5xl leading-[0.9] sm:text-7xl">Four domains across 17 live builds.</h2>
            <p className="max-w-md text-ink-soft">
              Organized for rapid exploration at the Expo — jump straight into curriculum math, STEM physics &amp; logic, AI sports trivia, or real-time 3D WebGL showcases.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            <div className="grid gap-2 lg:col-span-5">
              {trackDetails.map((track, index) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setTrackOpen(index)}
                  aria-pressed={trackOpen === index}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border px-4 py-4 text-left transition",
                    trackOpen === index ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/30",
                  )}
                >
                  <span>
                    <span className={cn("font-mono text-[11px] tracking-widest", trackOpen === index ? "text-[#ffb089]" : "text-ember-deep")}>
                      {track.index}
                    </span>
                    <span className="mt-1 block font-display text-3xl leading-none">{track.title}</span>
                  </span>
                  <span className="font-mono text-xs opacity-70">{projects.filter((project) => project.tracks.includes(track.id)).length} apps</span>
                </button>
              ))}
            </div>
            <div className="rounded-3xl border border-line bg-white p-6 lg:col-span-7 lg:p-8">
              <p className="font-mono text-[11px] tracking-[0.22em] text-ember-deep">
                {activeTrack.index} · {activeTrack.id.toUpperCase()}
              </p>
              <h3 className="mt-2 font-display text-5xl leading-none">{activeTrack.title}</h3>
              <p className="mt-4 text-lg text-ink-soft">{activeTrack.line}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-paper p-4">
                  <p className="font-mono text-[10px] tracking-widest text-ink/50">CORE CAPABILITIES</p>
                  <p className="mt-2 text-sm leading-relaxed">{activeTrack.focus}</p>
                </div>
                <div className="rounded-2xl bg-paper p-4">
                  <p className="font-mono text-[10px] tracking-widest text-ink/50">INCLUDED PROJECTS</p>
                  <p className="mt-2 text-sm leading-relaxed">{activeTrack.highlights}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCategory(activeTrack.id);
                  setSort("featured");
                  document.getElementById("exhibits")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-ember-deep"
              >
                Filter {activeTrack.id} projects
                <Icon name="arrow" />
              </button>
            </div>
          </div>
        </section>

        <section className="relative min-h-[560px] overflow-hidden">
          <img src="./images/isro-hall.jpg" alt="Satellite models on white pedestals in a bright exhibition hall" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/20" />
          <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-end px-4 py-14 sm:px-6 lg:px-8">
            <div className="max-w-xl text-white">
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#ffb089]">HALL C · BOTH DAYS</p>
              <h2 className="mt-2 font-display text-5xl leading-[0.9] sm:text-7xl">Exhibition by ISRO.</h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
                Mission models, launch stories, and timed windows where students can ask questions. Open across both festival days in Hall C alongside our 3D Space &amp; Action Showcase Lab. Last entry each day is 17:30.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  ["Hall C", "East block"],
                  ["Open Entry", "Both days"],
                  ["17:30", "Last entry"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm">
                    <p className="break-words font-display text-xl leading-none sm:text-3xl">{value}</p>
                    <p className="mt-1 text-xs text-white/80">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="schedule" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">04 — THE TWO DAYS</p>
          <h2 className="mt-2 max-w-3xl font-display text-5xl leading-[0.9] sm:text-7xl">Ignite, then showcase.</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setDay(1)}
              aria-pressed={day === 1}
              className={cn("rounded-3xl border px-5 py-4 text-left", day === 1 ? "border-ink bg-ink text-white" : "border-line bg-white")}
            >
              <span className={cn("font-mono text-[11px] tracking-widest", day === 1 ? "text-[#ffb089]" : "text-ember-deep")}>DAY 01 · FRIDAY</span>
              <span className="mt-1 block font-display text-4xl leading-none">27 November</span>
              <span className={cn("mt-1 block text-sm", day === 1 ? "text-white/70" : "text-ink-soft")}>Ignite — opening showcase, AI demos, physics arena.</span>
            </button>
            <button
              type="button"
              onClick={() => setDay(2)}
              aria-pressed={day === 2}
              className={cn("rounded-3xl border px-5 py-4 text-left", day === 2 ? "border-ink bg-ink text-white" : "border-line bg-white")}
            >
              <span className={cn("font-mono text-[11px] tracking-widest", day === 2 ? "text-[#ffb089]" : "text-ember-deep")}>DAY 02 · SATURDAY</span>
              <span className="mt-1 block font-display text-4xl leading-none">28 November</span>
              <span className={cn("mt-1 block text-sm", day === 2 ? "text-white/70" : "text-ink-soft")}>Showcase — finals, open house, awards.</span>
            </button>
          </div>
          <ol className="mt-8 border-l-2 border-ember/30 pl-5 sm:pl-8">
            {schedule[day].map((item) => (
              <li key={`${day}-${item.time}`} className="relative pb-7 last:pb-0">
                <span className="absolute -left-[1.55rem] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-ember sm:-left-[2.3rem]" />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-ember-deep">{item.time} IST</p>
                    <p className="mt-1 text-lg font-semibold leading-snug">{item.title}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink-soft">{item.place}</span>
                    <span className="rounded-full border border-line px-3 py-1 text-xs font-medium">{item.kind}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stalls" className="border-y border-line bg-white/50 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">HALL D</p>
            <h2 className="mt-2 max-w-3xl font-display text-5xl leading-[0.9] sm:text-6xl">Invited stalls, not a sponsor wall.</h2>
            <p className="mt-4 max-w-2xl text-ink-soft">
              Government departments and engineering colleges join the floor in Hall D — open house Saturday at 11:00.
            </p>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="font-display text-3xl">Departments</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {departments.map((item) => (
                    <li key={item.name} className="py-4">
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.show}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-3xl">Colleges</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {colleges.map((item) => (
                    <li key={item.name} className="py-4">
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.show}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="venue" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[11px] tracking-[0.28em] text-ember-deep">05 — THE GROUNDS</p>
          <h2 className="mt-2 font-display text-5xl leading-[0.9] sm:text-7xl">Walk the school, not a mall.</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <figure className="relative min-h-[280px] overflow-hidden rounded-3xl lg:col-span-5">
              <img src="./images/hills.jpg" alt="Low cloud over forested hills in Idukki" className="absolute inset-0 h-full w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-5 text-white">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#ffb089]">THODUPUZHA EAST</p>
                <p className="mt-1 font-display text-4xl leading-none">Vimala Public School</p>
                <p className="mt-2 text-sm text-white/80">Thodupuzha East P.O., Idukki District, Kerala</p>
              </figcaption>
            </figure>
            <div className="lg:col-span-7">
              <p className="text-ink-soft">
                Late November in town is usually warm and dry. Buses come into Thodupuzha; the school is a short ride from the stand. Follow the festival flags from the gate. Parking is limited — share a vehicle if you can.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Vimala+Public+School+Thodupuzha+East"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold"
              >
                <Icon name="pin" />
                Open in maps
              </a>
              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Campus zones">
                {zones.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setZone(item.id)}
                    aria-pressed={zone === item.id}
                    className={cn(
                      "min-h-[92px] rounded-2xl border p-3 text-left transition",
                      zone === item.id ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/30",
                    )}
                  >
                    <span className="flex items-center justify-between font-mono text-[10px] tracking-widest opacity-70">
                      {item.code}
                    </span>
                    <span className="mt-1 block font-display text-2xl leading-none">{item.name}</span>
                    <span className={cn("mt-1 block text-xs", zone === item.id ? "text-white/70" : "text-ink-soft")}>{item.title}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border border-line bg-white p-4">
                <p className="font-display text-3xl leading-none">{selectedZone.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{selectedZone.note}</p>
                {zoneProjects.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {zoneProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => openProject(project.id)}
                        className="rounded-full bg-paper px-3 py-2 text-sm font-medium transition hover:bg-ink hover:text-white"
                      >
                        {project.code} {project.name}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-ink-soft">Dedicated showcase &amp; event stage zone.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-ink text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#ffb089]">THE LINE ON THE POSTER</p>
            <h2 className="mt-3 font-display text-[clamp(4rem,12vw,8.5rem)] leading-[0.82]">
              INVENT.
              <span className="block bg-gradient-to-r from-[#ffb15a] via-[#ff4d12] to-[#ffb15a] bg-clip-text text-transparent">CREATE.</span>
              INSPIRE.
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#exhibits" className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-paper">
                Launch 17 Interactive Demos
              </a>
              <a href="#schedule" className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition hover:border-white">
                View Two-Day Schedule
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              TinkerTodz runs hands-on AI, STEAM and robotics with schools. Xplora is the weekend the lab doors open.
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#ffb089]">FESTIVAL DESK</p>
            <p className="mt-3 font-display text-3xl leading-none">Vimala Public School</p>
            <p className="mt-2 text-sm text-white/70">Thodupuzha East P.O., Idukki District, Kerala</p>
            <p className="mt-2 text-sm text-white/70">27–28 November 2026</p>
            <a href="mailto:festival@tinkertodz.in" className="mt-3 inline-block text-sm text-[#ffb089]">
              festival@tinkertodz.in
            </a>
          </div>
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#ffb089]">ON THIS PAGE</p>
            <ul className="mt-3 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="text-white/80 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>Invent. Create. Inspire.</p>
            <p>Built by students of Vimala Public School · Xplora 2K26 — 17 live AI, Math, STEM &amp; 3D WebGL projects.</p>
          </div>
        </div>
        <div className="marquee overflow-hidden border-t border-ember/40 bg-[#0d0c0b] text-white">
          <div className="marquee-track py-3">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {[
                  "Built by students of Vimala Public School",
                  "Xplora 2K26 — Science, AI & Robotics Expo",
                  "Thodupuzha East · Idukki",
                  "17 Live Interactive Projects",
                  "Built by students of Vimala Public School",
                  "Invent. Create. Inspire.",
                ].map((item, idx) => (
                  <span key={`${copy}-${idx}-${item}`} className="flex items-center font-display text-lg tracking-[0.14em] sm:text-xl">
                    <span className="px-4">{item}</span>
                    <span className="text-ember">●</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </footer>

      {active && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-ink/60 backdrop-blur-[2px]" role="presentation" onClick={closeProject}>
          <div className="flex min-h-full justify-center sm:items-center sm:p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="brief-title"
              className="relative w-full max-w-6xl overflow-hidden bg-paper sm:my-4 sm:rounded-3xl lg:grid lg:min-h-[640px] lg:grid-cols-2"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative h-64 bg-ink sm:h-80 lg:h-auto lg:min-h-full">
                {inlinePreview ? (
                  <iframe
                    src={active.demoUrl}
                    title={active.name}
                    allow="fullscreen; pointer-lock"
                    className="h-full min-h-[380px] w-full border-0 bg-ink lg:min-h-[640px]"
                  />
                ) : (
                  <>
                    <img src={active.image} alt={active.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                    <span className={cn("absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-semibold", engineClass(active.engine))}>
                      {active.engine}
                    </span>
                  </>
                )}
              </div>
              <div className="px-5 py-6 pb-16 sm:px-8 sm:py-8">
                <p className="font-mono text-[11px] tracking-[0.18em] text-ember-deep">
                  {active.code} · {active.hall}
                </p>
                <h2 id="brief-title" className="mt-2 font-display text-5xl leading-[0.9] sm:text-6xl">
                  {active.name}
                </h2>
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-ink-soft">
                  BUILT BY STUDENTS OF VIMALA PUBLIC SCHOOL
                </p>
                <p className="mt-3 text-lg text-ink-soft">{active.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tracks.map((track) => (
                    <span key={track} className="rounded-full bg-white px-3 py-1 text-xs font-semibold">
                      {track}
                    </span>
                  ))}
                  <span className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink-soft">
                    {active.device}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={active.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-ember-deep px-5 text-sm font-semibold text-white transition hover:bg-ink"
                  >
                    <Icon name="play" />
                    <span>Launch Fullscreen</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setInlinePreview((prev) => !prev)}
                    className="h-11 rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-ember-deep"
                  >
                    {inlinePreview ? "Show Cover Art" : "Preview Inline"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const url = `${window.location.origin}${window.location.pathname}#exhibit-${active.id}`;
                      navigator.clipboard.writeText(url).then(
                        () => setCopied(true),
                        () => setCopied(false),
                      );
                    }}
                    className="h-11 rounded-full border border-line bg-white px-4 text-sm font-semibold"
                  >
                    {copied ? "Link copied" : "Copy link"}
                  </button>
                </div>

                <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink-soft">
                  {active.story.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-5 border-l-4 border-ember bg-white px-4 py-3">
                  <p className="font-mono text-[10px] tracking-widest text-ember-deep">CONTROLS &amp; INTERACTION</p>
                  <p className="mt-1 text-sm leading-relaxed">{active.controls}</p>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-2">
                  {active.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl bg-white px-2 py-3 text-center">
                      <dt className="text-[10px] uppercase tracking-wide text-ink-soft">{metric.label}</dt>
                      <dd className="mt-1 break-words font-display text-xl leading-none sm:text-3xl">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 rounded-2xl border border-line bg-white px-4 py-3">
                  <p className="font-mono text-[10px] tracking-widest text-ink-soft">DEPLOYMENT NOTE</p>
                  <p className="mt-1 text-sm leading-relaxed">{active.note}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.stack.map((item) => (
                    <span key={item} className="rounded-full border border-line px-3 py-1 text-xs">
                      {item}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-xs text-ink-soft">Tip: Arrow keys (← / →) cycle between projects. Esc closes this view.</p>
                <div className="mt-6">
                  <p className="font-mono text-[10px] tracking-widest text-ink-soft">MORE IN THIS TRACK</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {projects
                      .filter((project) => project.id !== active.id && project.tracks.some((track) => active.tracks.includes(track)))
                      .slice(0, 3)
                      .map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => openProject(project.id)}
                          className="rounded-full bg-white px-3 py-2 text-sm font-medium transition hover:bg-ink hover:text-white"
                        >
                          {project.name}
                        </button>
                      ))}
                  </div>
                </div>
                <button type="button" onClick={closeProject} className="mt-8 text-sm font-semibold text-ember-deep">
                  Close brief
                </button>
              </div>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              closeProject();
            }}
            className="fixed right-3 top-3 z-[80] inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md"
            aria-label="Close brief"
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  );
}
