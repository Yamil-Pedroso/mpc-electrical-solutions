import { useEffect, useState, type ReactNode } from "react";
import { AppearanceContext, CHRISTMAS_KEY, THEME_KEY, readPreference, type Theme } from "@/lib/appearance";

function storedTheme(): Theme | null {
  const value = readPreference(THEME_KEY);
  return value === "light" || value === "dark" ? value : null;
}

export default function AppearanceProvider({ children }: { children: ReactNode }) {
  const [override, setOverride] = useState(storedTheme);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [christmasEnabled, setChristmasEnabled] = useState(() => readPreference(CHRISTMAS_KEY) !== "false");
  const theme: Theme = override ?? (systemDark ? "dark" : "light");

  useEffect(() => {
    const root = document.documentElement;
    if (override) root.dataset.theme = override;
    else delete root.dataset.theme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) meta.content = override ?? "light dark";
  }, [override]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => setSystemDark(media.matches);
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_KEY || event.key === null) setOverride(storedTheme());
      if (event.key === CHRISTMAS_KEY || event.key === null) {
        setChristmasEnabled(readPreference(CHRISTMAS_KEY) !== "false");
      }
    };
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    // Selecting the current system scheme restores automatic system following.
    const preference = next === (systemDark ? "dark" : "light") ? null : next;
    setOverride(preference);
    try {
      if (preference) localStorage.setItem(THEME_KEY, preference);
      else localStorage.removeItem(THEME_KEY);
    } catch { /* The controls still work when storage is unavailable. */ }
  };

  const toggleChristmas = () => {
    const next = !christmasEnabled;
    setChristmasEnabled(next);
    try { localStorage.setItem(CHRISTMAS_KEY, String(next)); } catch { /* Keep the in-memory preference. */ }
  };

  return (
    <AppearanceContext.Provider value={{ theme, christmasEnabled, toggleTheme, toggleChristmas }}>
      {children}
    </AppearanceContext.Provider>
  );
}
