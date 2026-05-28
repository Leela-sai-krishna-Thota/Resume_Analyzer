import { SkillsAnalysis } from "../types";
import { Check, AlertCircle, HelpCircle, PlusCircle, Sparkles, Flame } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface SkillsPanelProps {
  skills: SkillsAnalysis;
}

export default function SkillsPanel({ skills }: SkillsPanelProps) {
  const { theme } = useCustomTheme();

  return (
    <div className="space-y-8" id="skills-analysis-panel">
      
      {/* Percentage Row */}
      <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-sans font-bold text-zinc-810 dark:text-zinc-100 flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
            Keyword Correlation Match
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Exact and contextual match rate of target JD keywords detected inside your resume.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className={`text-3xl font-black font-sans ${theme.textBrand}`}>
              {skills.keywordMatchPercentage}%
            </span>
          </div>
          <div className="w-24 bg-zinc-100 dark:bg-zinc-850 rounded-full h-2.5 overflow-hidden">
            <div 
              className={`h-2.5 rounded-full transition-all duration-1000 ${
                theme.id === "mono" 
                  ? "bg-zinc-900 dark:bg-zinc-100" 
                  : theme.id === "indigo"
                  ? "bg-indigo-600 dark:bg-indigo-500"
                  : theme.id === "emerald"
                  ? "bg-emerald-600 dark:bg-emerald-500"
                  : theme.id === "amber"
                  ? "bg-amber-500 dark:bg-amber-400"
                  : "bg-violet-600 dark:bg-violet-500"
              }`}
              style={{ width: `${skills.keywordMatchPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Grid: Matching vs Missing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* MATCHING SKILLS BOX */}
        <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm flex flex-col">
          <h4 className="text-sm font-bold font-sans uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-805 mb-4">
            <Check className="w-4 h-4" />
            Present & Matched ({skills.matchingSkills?.length || 0})
          </h4>

          {skills.matchingSkills && skills.matchingSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.matchingSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-semibold"
                >
                  <Check className="w-3.5 h-3.5" />
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-zinc-400 dark:text-zinc-500 italic py-6 text-center">
              No overlapping technical keywords identified. Focus on matching JD phrases.
            </p>
          )}
        </div>

        {/* MISSING SKILLS BOX */}
        <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm flex flex-col">
          <h4 className="text-sm font-bold font-sans uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-805 mb-4">
            <AlertCircle className="w-4 h-4" />
            Missing Crucial Keywords ({skills.missingKeywords?.length || 0})
          </h4>

          {skills.missingKeywords && skills.missingKeywords.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.missingKeywords.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 text-rose-700 dark:text-rose-400 rounded-lg text-xs font-semibold"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-zinc-400 dark:text-zinc-500 italic py-6 text-center">
              Pronged checklist cleared! No major keyword matches are missing currently.
            </p>
          )}
        </div>

      </div>

      {/* RECOMMENDED SKILLS PANELS AND REASONS */}
      {skills.recommendedSkills && skills.recommendedSkills.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-sm font-sans font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Contextual Recommendation & Skills Tuning
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.recommendedSkills.map((rec) => (
              <div
                key={rec.skill}
                className={`p-5 bg-white dark:bg-zinc-900/55 border border-zinc-150 dark:border-zinc-805 ${theme.borderHover} rounded-2xl transition-all shadow-sm flex items-start space-x-3`}
              >
                <div className={`p-2 rounded-xl mt-0.5 shadow-sm ${
                  theme.id === "mono"
                    ? "bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100"
                    : theme.id === "indigo"
                    ? "bg-indigo-50 dark:bg-zinc-950/20 text-indigo-600 dark:text-indigo-400"
                    : theme.id === "emerald"
                    ? "bg-emerald-50 dark:bg-zinc-950/20 text-emerald-600 dark:text-emerald-400"
                    : theme.id === "amber"
                    ? "bg-amber-50 dark:bg-zinc-950/20 text-amber-600 dark:text-amber-400"
                    : "bg-violet-50 dark:bg-zinc-950/20 text-violet-600 dark:text-violet-400"
                }`}>
                  <PlusCircle className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-sans font-extrabold text-sm text-zinc-800 dark:text-zinc-100 flex items-center gap-1.5">
                    {rec.skill}
                    <Sparkles className={`w-3 h-3 ${theme.textBrand}`} />
                  </h5>
                  <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed mt-1.5">
                    {rec.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
