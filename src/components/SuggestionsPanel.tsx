import { useState } from "react";
import { ImprovementSuggestion, ActionVerbImprovement } from "../types";
import { AlertTriangle, CheckCircle, Copy, Check, Sparkles, TrendingUp, HelpCircle } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface SuggestionsPanelProps {
  suggestions: ImprovementSuggestion[];
  actionVerbs: ActionVerbImprovement[];
  optimizedSummary: string;
}

export default function SuggestionsPanel({
  suggestions,
  actionVerbs,
  optimizedSummary,
}: SuggestionsPanelProps) {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedVerbIndex, setCopiedVerbIndex] = useState<number | null>(null);
  const { theme } = useCustomTheme();

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(optimizedSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const handleCopyVerb = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedVerbIndex(index);
      setTimeout(() => setCopiedVerbIndex(null), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const getImpactColor = (impact: "High" | "Medium" | "Low" | string) => {
    switch (impact?.toLowerCase()) {
      case "high":
        return "bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-900";
      case "medium":
        return "bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900";
      default:
        return "bg-zinc-50 dark:bg-zinc-805 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-705";
    }
  };

  return (
    <div className="space-y-8" id="suggestions-panel">
      
      {/* SECTION 1: Optimized summary card wrapper */}
      <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className={`absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 ${
          theme.id === "emerald"
            ? "bg-emerald-50 dark:bg-emerald-950/10"
            : theme.id === "amber"
            ? "bg-amber-50 dark:bg-amber-950/10"
            : theme.id === "violet"
            ? "bg-violet-50 dark:bg-violet-950/10"
            : theme.id === "mono"
            ? "bg-zinc-100 dark:bg-zinc-800/20"
            : "bg-indigo-50 dark:bg-indigo-950/20"
        } rounded-full blur-2xl pointer-events-none`} />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4 mb-4">
          <div>
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${theme.textBrand}`}>
              AI Powered Draft Hook
            </span>
            <h3 className="text-base font-sans font-extrabold text-zinc-850 dark:text-zinc-100 flex items-center gap-1.5">
              Optimized Summary Draft
              <Sparkles className={`w-4 h-4 ${theme.textBrand} animate-pulse`} />
            </h3>
          </div>

          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-805 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-850 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer transition-all shadow-sm"
            id="btn-copy-summary"
          >
            {copiedSummary ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Summary
              </>
            )}
          </button>
        </div>

        <p className="text-zinc-705 dark:text-zinc-300 text-sm leading-relaxed p-4 bg-zinc-50/50 dark:bg-zinc-900/40 rounded-xl border border-zinc-100 dark:border-zinc-800/60 font-medium italic">
          "{optimizedSummary}"
        </p>
        <p className="text-[10px] text-zinc-400 mt-2.5 px-1 leading-normal font-medium">
          💡 Paste this directly into the header section of your resume to make an instant impression. Include real achievements inside the placeholder metrics.
        </p>
      </div>

      {/* SECTION 2: General improvement Suggestions cards */}
      <div className="space-y-4">
        <h4 className="text-sm font-sans font-bold text-zinc-505 dark:text-zinc-400 uppercase tracking-wider">
          Structural Improvement Suggestions
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suggestions.map((sug, idx) => (
            <div
              key={idx}
              className={`p-5 bg-white dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-805 rounded-2xl flex flex-col justify-between shadow-sm transition-all ${theme.borderHover}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-2.5 py-0.5 border text-[10px] font-mono font-bold rounded-lg ${
                    theme.id === "mono"
                      ? "bg-zinc-105 border-zinc-200 text-zinc-800 dark:bg-zinc-850 dark:border-zinc-700 dark:text-zinc-200"
                      : theme.id === "indigo"
                      ? "bg-indigo-50/80 border-indigo-100 text-indigo-700 dark:bg-indigo-950/30 dark:border-indigo-900"
                      : theme.id === "emerald"
                      ? "bg-emerald-50/80 border-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-900"
                      : theme.id === "amber"
                      ? "bg-amber-50/80 border-amber-100 text-amber-700 dark:bg-amber-950/30 dark:border-amber-900"
                      : "bg-violet-50/80 border-violet-100 text-violet-700 dark:bg-violet-950/30 dark:border-violet-905"
                  }`}>
                    {sug.section}
                  </span>
                  <span className={`px-2 py-0.5 border text-[10px] font-bold rounded-lg ${getImpactColor(sug.impact)}`}>
                    {sug.impact} Impact
                  </span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 text-xs font-medium leading-relaxed">
                  {sug.suggestion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: Verb optimizations (Original vs Improved) */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-sans font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className={`w-4 h-4 ${theme.textBrand}`} />
            Passive to Active Power Phrasing
          </h4>
          <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
            Convert weak or static tasks description into outstanding metricsdriven results statements instantly.
          </p>
        </div>

        <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900/55 shadow-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-850/80 text-zinc-500 dark:text-zinc-400 font-mono border-b border-zinc-200 dark:border-zinc-800">
                <th className="p-4 font-bold max-w-[140px] truncate">Passive/Weak Verb</th>
                <th className="p-4 font-bold">Recommended Active Verb Statement</th>
                <th className="p-4 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-850">
              {actionVerbs.map((verb, idx) => (
                <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-850/25 transition-colors">
                  <td className="p-4 font-medium text-rose-600 dark:text-rose-400 italic bg-rose-50/10 max-w-[140px] truncate">
                    "{verb.original}"
                  </td>
                  <td className="p-4 font-semibold text-zinc-705 dark:text-zinc-300 leading-normal">
                    {verb.improved}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleCopyVerb(verb.improved, idx)}
                      className="p-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-705 text-zinc-500 dark:text-zinc-350 hover:text-zinc-700 cursor-pointer transition-all inline-flex items-center"
                      title="Copy improved statement"
                    >
                      {copiedVerbIndex === idx ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
