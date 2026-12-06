import { Moon, Sun, TreePine } from "lucide-react";
import { useEffect, useState } from "react";
import { readPreference, useAppearance } from "@/lib/appearance";
import ChristmasConfetti from "./ChristmasConfetti";

const confettiDurationMs = 8000;
const welcomeKey = "mpc_christmas_welcome_seen";
let visitedThisPageLoad = false;

function allowsConfetti() {
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

export default function AppearanceControls() {
  const { theme, christmasEnabled, toggleTheme, toggleChristmas } = useAppearance();
  const [showConfetti, setShowConfetti] = useState(() =>
    christmasEnabled && !visitedThisPageLoad && readPreference(welcomeKey) === null && allowsConfetti()
  );

  useEffect(() => {
    visitedThisPageLoad = true;
    try { localStorage.setItem(welcomeKey, "true"); } catch { /* Remember this visit in memory. */ }
  }, []);

  useEffect(() => {
    if (!showConfetti) return;
    const timer = window.setTimeout(() => setShowConfetti(false), confettiDurationMs);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  function handleChristmasClick() {
    setShowConfetti(!christmasEnabled && allowsConfetti());
    toggleChristmas();
  }

  return (
    <div
      role="group"
      aria-label="Display preferences"
      className="fixed right-4 z-60 flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/95 p-1.5 shadow-[0_8px_32px_rgba(5,26,55,0.18)] backdrop-blur-md sm:right-6 dark:border-slate-600 dark:bg-[#14233b]/95"
      style={{ bottom: "calc(6rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <button
        type="button"
        aria-label="Christmas decorations"
        aria-pressed={christmasEnabled}
        title={christmasEnabled ? "Hide Christmas garland" : "Show Christmas garland"}
        onClick={handleChristmasClick}
        className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#da1f27] ${christmasEnabled ? "bg-[#174b3c] text-[#f5d992]" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"}`}
      >
        <TreePine size={23} strokeWidth={1.6} aria-hidden="true" />
        {christmasEnabled && <span aria-hidden="true" className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#ef5350]" />}
      </button>
      {showConfetti && christmasEnabled && <ChristmasConfetti durationMs={confettiDurationMs} />}
      <span aria-hidden="true" className="h-6 w-px bg-slate-200 dark:bg-slate-600" />
      <button
        type="button"
        role="switch"
        aria-label="Dark theme"
        aria-checked={theme === "dark"}
        title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onClick={toggleTheme}
        className="relative h-11 w-20 cursor-pointer rounded-full bg-slate-100 text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#da1f27] dark:bg-[#091427] dark:text-slate-400"
      >
        <span aria-hidden="true" className={`absolute left-1 top-1 h-9 w-9 rounded-full bg-white shadow-sm transition-transform duration-300 motion-reduce:transition-none dark:bg-[#31425e] ${theme === "dark" ? "translate-x-9" : "translate-x-0"}`} />
        <Sun aria-hidden="true" size={19} className={`absolute left-3 top-3 ${theme === "light" ? "text-amber-600" : "text-slate-400"}`} />
        <Moon aria-hidden="true" size={19} className={`absolute right-3 top-3 ${theme === "dark" ? "text-amber-100" : "text-slate-500"}`} />
      </button>
    </div>
  );
}
