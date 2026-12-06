import { createContext, useContext } from "react";

export type Theme = "light" | "dark";
export const THEME_KEY = "mpc_theme";
export const CHRISTMAS_KEY = "mpc_christmas_enabled";

export function readPreference(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

export const AppearanceContext = createContext<{
  theme: Theme;
  christmasEnabled: boolean;
  toggleTheme: () => void;
  toggleChristmas: () => void;
} | null>(null);

export function useAppearance() {
  const context = useContext(AppearanceContext);
  if (!context) throw new Error("AppearanceProvider is required.");
  return context;
}
