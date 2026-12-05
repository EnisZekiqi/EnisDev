import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion"; // if you use the new package: from "motion/react"

const LINKS = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
];
const SECTION_IDS = [...LINKS.map((link) => link.id), "contact"];

const spring = { type: "spring", stiffness: 380, damping: 32 };

/* ---------- theme ---------- */
function useTheme() {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    const initial =
      saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return [theme, toggle];
}

/* ---------- scroll spy ---------- */
function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const idsKey = ids.join("|");
  useEffect(() => {
    const updateActive = () => {
      const line = window.innerHeight * 0.4;
      const sections = idsKey.split("|")
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= line)
        .at(-1) || sections[0];
      if (current) setActive(current.id);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [idsKey]);
  return active;
}

/* ---------- theme toggle: sun/moon morph ---------- */
function ThemeToggle({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button
      onClick={onToggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      style={styles.iconBtn}
    >
      <motion.svg width="20" height="20" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        animate={{ rotate: dark ? 40 : 0 }} transition={spring}>
        {/* the circle grows into a moon-ish disc; rays fade out */}
        <motion.circle cx="12" cy="12" animate={{ r: dark ? 8 : 4.5 }} transition={spring} />
        <motion.g animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.6 : 1 }}
          style={{ originX: "12px", originY: "12px" }} transition={{ duration: 0.2 }}>
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </motion.g>
        <motion.circle cx="16" cy="9" fill="var(--surface)" stroke="none"
          animate={{ r: dark ? 6 : 0 }} transition={spring} />
      </motion.svg>
    </button>
  );
}

/* ---------- main ---------- */
export default function Navbar({ name = "Enis Zekiqi" }) {
  const reduce = useReducedMotion();
  const [theme, toggleTheme] = useTheme();
  const active = useActiveSection(SECTION_IDS);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(y > 40);
    setHidden(y > prev && y > 240 && !open); // hide going down, show going up
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <motion.header
      style={styles.wrap}
      initial={reduce ? false : { y: -90, opacity: 0 }}
      animate={{ y: hidden ? -110 : 0, opacity: 1 }}
      transition={hidden ? { duration: 0.25 } : { ...spring, delay: hidden ? 0 : 0.15 }}
    >
      <motion.nav
        aria-label="Main"
        style={styles.pill}
        animate={{
          paddingTop: compact ? 8 : 12,
          paddingBottom: compact ? 8 : 12,
          boxShadow: compact ? "var(--nav-shadow)" : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={spring}
      >
        <a href="#top" style={styles.logo} onClick={() => setOpen(false)}>
            <svg  xmlns="http://w3.org" viewBox="0 0 100 100" width="28" height="28" fill="currentColor">
            <rect x="20" y="20" width="60" height="12" rx="6" />
            <rect x="20" y="44" width="44" height="12" rx="6" />
            <rect x="20" y="68" width="60" height="12" rx="6" />
            </svg>
          <span className="nav-name">{name}</span>
        </a>

        {/* desktop links with a sliding highlight */}
        <ul className="nav-desktop" style={styles.list}>
          {LINKS.map((l) => (
            <li key={l.id} style={{ position: "relative" }}>
              <a href={`#${l.id}`} style={{
                ...styles.link,
                color: active === l.id ? "var(--text)" : "var(--muted)",
              }}>
                {active === l.id && (
                  <motion.span layoutId="nav-pill" transition={spring} style={styles.activePill} />
                )}
                <span style={{ position: "relative" }}>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div style={styles.right}>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <motion.a href="#contact" className="nav-desktop" style={styles.cta}
            whileHover={{ y: -1 }} whileTap={{ scale: 0.96 }}>
            Contact me
          </motion.a>

          {/* hamburger that morphs into a close icon */}
          <button className="nav-mobile" style={styles.iconBtn} onClick={() => setOpen(!open)}
            aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <motion.line x1="4" x2="20" animate={open ? { y1: 12, y2: 12, rotate: 45 } : { y1: 8, y2: 8, rotate: 0 }}
                style={{ originX: "12px", originY: "12px" }} transition={spring} />
              <motion.line x1="4" x2="20" animate={open ? { y1: 12, y2: 12, rotate: -45 } : { y1: 16, y2: 16, rotate: 0 }}
                style={{ originX: "12px", originY: "12px" }} transition={spring} />
            </svg>
          </button>
        </div>

        {/* scroll progress, drawn along the bottom edge of the pill */}
        <motion.span aria-hidden style={{ ...styles.progress, scaleX: progress }} />
      </motion.nav>

      {/* mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            style={styles.sheet}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            {[...LINKS, { id: "contact", label: "Contact" }].map((l, i) => (
              <motion.a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}
                style={{ ...styles.sheetLink, color: active === l.id ? "var(--primary)" : "var(--text)" }}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * i + 0.05, ...spring }}>
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-mobile { display: none !important; }
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: inline-flex !important; }
        }
        @media (max-width: 400px) { .nav-name { display: none; } }
        nav a:focus-visible, nav button:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
      `}</style>
    </motion.header>
  );
}

const styles = {
  wrap: { position: "fixed", top: 14, left: 0, right: 0, zIndex: 500, display: "flex",
    flexDirection: "column", alignItems: "center", padding: "0 14px", pointerEvents: "none" },
  pill: { pointerEvents: "auto", position: "relative", overflow: "hidden", width: "min(1120px, 100%)",
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
    padding: "12px 12px 12px 18px", borderRadius: 999, background: "var(--nav-bg)",
    border: "border border-border", backdropFilter: "blur(14px) saturate(1.3)",
    WebkitBackdropFilter: "blur(14px) saturate(1.3)" },
  logo: { display: "flex", alignItems: "center", gap: 10, color: "var(--text)",
    textDecoration: "none", fontWeight: 600, letterSpacing: "-0.01em" },
  logoMark: { display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: 999,
    background: "var(--primary)", color: "var(--on-primary)", fontSize: 14, fontWeight: 700 },
  list: { display: "flex", gap: 4, listStyle: "none", margin: 0, padding: 0 },
  link: { position: "relative", display: "block", padding: "8px 16px", borderRadius: 999,
    textDecoration: "none", fontSize: 15, fontWeight: 500, transition: "color .2s" },
  activePill: { position: "absolute", inset: 0, borderRadius: 999, background: "var(--surface-2)" },
  right: { display: "flex", alignItems: "center", gap: 8 },
  iconBtn: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38,
    height: 38, borderRadius: 999, border: "1px solid var(--border)", background: "transparent",
    color: "var(--text)", cursor: "pointer" },
  cta: { padding: "9px 18px", borderRadius: 999, background: "var(--primary)",
    color: "var(--on-primary)", textDecoration: "none", fontSize: 15, fontWeight: 600 },
  progress: { position: "absolute", left: 0, right: 0, bottom: 0, height: 2,
    background: "var(--accent)", transformOrigin: "0 50%" },
  sheet: { pointerEvents: "auto", marginTop: 8, width: "min(920px, 100%)", display: "flex",
    flexDirection: "column", gap: 4, padding: 16, borderRadius: 28, background: "var(--nav-bg)",
    border: "1px solid var(--border)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
    boxShadow: "var(--nav-shadow)" },
  sheetLink: { padding: "14px 12px", fontSize: 22, fontWeight: 600, textDecoration: "none",
    letterSpacing: "-0.02em" },
};