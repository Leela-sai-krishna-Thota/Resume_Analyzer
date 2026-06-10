import { Moon, Sun, Award } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onReset: () => void;
  hasResult: boolean;
}

export default function Navbar({ darkMode, toggleDarkMode, onReset, hasResult }: NavbarProps) {
  const { theme } = useCustomTheme();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/75 dark:bg-[#09090b]/50 border-b border-zinc-200 dark:border-zinc-805 transition-colors duration-300 print:hidden">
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
