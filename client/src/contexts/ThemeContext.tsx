import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "dark" | "slate" | "graphite";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("app-theme");
    return (stored as Theme) || defaultTheme;
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Clear existing theme classes
    root.classList.remove("theme-slate", "theme-graphite", "dark");
    
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "slate") {
      root.classList.add("theme-slate", "dark");
    } else if (theme === "graphite") {
      root.classList.add("theme-graphite", "dark");
    }

    localStorage.setItem("app-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
