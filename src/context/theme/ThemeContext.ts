import { createContext, useContext } from "react";

export const SUPPORTED_THEMES = ["light", "dark"] as const;

export type Theme = (typeof SUPPORTED_THEMES)[number];
export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};
