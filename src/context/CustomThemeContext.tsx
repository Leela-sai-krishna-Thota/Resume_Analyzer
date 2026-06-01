import { createContext, useContext, ReactNode } from "react";
import { DesignThemeID, ThemeConfig, THEME_PRESETS } from "../lib/theme";

interface ThemeContextType {
  activeThemeId: DesignThemeID;
  theme: ThemeConfig;
  setThemeId: (id: DesignThemeID) => void;
  presets: ThemeConfig[];
}

const CustomThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function CustomThemeProvider({ children }: { children: ReactNode }) {
  const activeThemeId: DesignThemeID = "indigo";
  const theme = THEME_PRESETS[activeThemeId];
  const presets = [theme];

  const setThemeId = () => {
    // Presets removed - default theme only
  };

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
