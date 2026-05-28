import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { DesignThemeID, ThemeConfig, THEME_PRESETS } from "../lib/theme";

interface ThemeContextType {
  activeThemeId: DesignThemeID;
  theme: ThemeConfig;
  setThemeId: (id: DesignThemeID) => void;
  presets: ThemeConfig[];
}

const CustomThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function CustomThemeProvider({ children }: { children: ReactNode }) {
  const [activeThemeId, setActiveThemeId] = useState<DesignThemeID>(() => {
    const saved = localStorage.getItem("optima-design-theme") as DesignThemeID;
    return saved in THEME_PRESETS ? saved : "indigo";
  });

  const setThemeId = (id: DesignThemeID) => {
    if (id in THEME_PRESETS) {
      setActiveThemeId(id);
      localStorage.setItem("optima-design-theme", id);
    }
  };

  const theme = THEME_PRESETS[activeThemeId];
  const presets = Object.values(THEME_PRESETS);

  return (
    <CustomThemeContext.Provider value={{ activeThemeId, theme, setThemeId, presets }}>
      {children}
    </CustomThemeContext.Provider>
  );
}

export function useCustomTheme() {
  const context = useContext(CustomThemeContext);
  if (!context) {
    throw new Error("useCustomTheme must be used within a CustomThemeProvider");
  }
  return context;
}
