import { useState, useRef, useEffect } from "react";
import { Briefcase, Eye, Moon, Sun, Award, Palette, Check, Sparkles } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onReset: () => void;
  hasResult: boolean;
}

export default function Navbar({ darkMode, toggleDarkMode, onReset, hasResult }: NavbarProps) {
  const { theme, activeThemeId, setThemeId, presets } = useCustomTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowThemeMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getSplatColor = (id: string) => {
    switch(id) {
      case "indigo": return "bg-indigo-500";
      case "emerald": return "bg-emerald-500";
      case "amber": return "bg-amber-500";
      case "violet": return "bg-violet-500";
      default: return "bg-zinc-500 dark:bg-zinc-300";
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/75 dark:bg-[#09090b]/50 border-b border-zinc-200 dark:border-zinc-805 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={onReset} id="logo-branding">
            <div className={`p-2 ${theme.primaryBrand} rounded-xl shadow-md transition-all duration-300`}>
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                ATS <span className={`${theme.textBrand} font-extrabold transition-all duration-300`}>Optima</span>
              </span>
              <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-500 -mt-1 uppercase tracking-wider font-semibold">
                AI Resume Analyzer
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2.5 relative">
            {hasResult && (
              <button
                onClick={onReset}
                className="hidden sm:inline-flex items-center px-4 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer"
                id="btn-new-analysis"
              >
                New Analysis
              </button>
            )}

            {/* Design Theme Selector Dropdown Option Trigger */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer flex items-center gap-1.5"
                aria-label="Customize theme design"
                id="theme-design-selector"
              >
                <Palette className={`w-4.5 h-4.5 ${theme.textBrand}`} />
                <span className="hidden md:inline text-xs font-bold text-zinc-600 dark:text-zinc-300 uppercase tracking-wide">
                  Design Presets
                </span>
              </button>

              {showThemeMenu && (
                <div className="absolute right-0 mt-2.5 w-72 origin-top-right rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-205 dark:border-zinc-800 shadow-2xl ring-1 ring-black/5 focus:outline-none p-3 z-50 animate-fade-in">
                  <div className="px-2.5 py-1.5 border-b border-zinc-100 dark:border-zinc-900 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-extrabold block">
                      Recruiter Interface Tuning
                    </span>
                    <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-200 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                      Select App Style Preset
                    </h4>
                  </div>
                  <div className="space-y-1">
                    {presets.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => {
                          setThemeId(preset.id);
                          setShowThemeMenu(false);
                        }}
                        className={`w-full flex items-start gap-2.5 p-2 rounded-xl text-left transition-all ${
                          activeThemeId === preset.id
                            ? "bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold"
                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full mt-0.5 shrink-0 ${getSplatColor(preset.id)} ring-2 ring-white dark:ring-zinc-950 shadow-sm`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold truncate flex items-center justify-between">
                            <span>{preset.name}</span>
                            {activeThemeId === preset.id && <Check className="w-3.5 h-3.5 text-emerald-500" />}
                          </p>
                          <p className="text-[10px] opacity-85 leading-normal text-zinc-400 dark:text-zinc-500 line-clamp-2 mt-0.5">
                            {preset.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer"
              aria-label="Toggle dark mode"
              id="theme-toggler"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-500 fill-amber-500/20" /> : <Moon className="w-4.5 h-4.5 text-zinc-700" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
