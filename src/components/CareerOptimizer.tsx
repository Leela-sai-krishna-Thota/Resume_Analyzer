import { ProjectRecommendation, LinkedInOptimization, GithubOptimization } from "../types";
import { FolderGit2, Linkedin, Github, Award, Sparkles, AlertCircle, CircleCheck } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface CareerOptimizerProps {
  projects: ProjectRecommendation[];
  linkedin: LinkedInOptimization[];
  github: GithubOptimization[];
  certs: string[];
}

export default function CareerOptimizer({
  projects,
  linkedin,
  github,
  certs,
}: CareerOptimizerProps) {
  const { theme } = useCustomTheme();

  return (
    <div className="space-y-8" id="career-optimization-panel">
      
      {/* Dynamic Projects Suggestions */}
      {projects && projects.length > 0 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-sans font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <FolderGit2 className={`w-5 h-5 ${theme.textBrand} animate-pulse`} />
              Strategic Project Recommendations
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              Add projects with the skeletons below to cover missing skills and display strong technical alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((proj, idx) => (
              <div
                key={idx}
                className={`p-5 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition-all ${theme.borderHover}`}
              >
                <div>
                  <div className={`p-2.5 rounded-xl w-fit mb-3.5 shadow-sm ${
                    theme.id === "mono"
                      ? "bg-zinc-105 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100"
                      : theme.id === "indigo"
                      ? "bg-indigo-50 dark:bg-zinc-950/40 text-indigo-600 dark:text-indigo-400"
                      : theme.id === "emerald"
                      ? "bg-emerald-50 dark:bg-zinc-950/40 text-emerald-600 dark:text-emerald-400"
                      : theme.id === "amber"
                      ? "bg-amber-50 dark:bg-zinc-950/40 text-amber-600 dark:text-amber-400"
                      : "bg-violet-50 dark:bg-zinc-950/40 text-violet-600 dark:text-violet-400"
                  }`}>
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-sans font-extrabold text-sm text-zinc-800 dark:text-zinc-150">
                    {proj.title}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-normal mt-2">
                    {proj.description}
                  </p>
                </div>

                <div className={`pt-4 border-t border-zinc-100 dark:border-zinc-800/50 mt-4 text-[10px] font-mono ${theme.textBrand} font-bold tracking-tight`}>
                  RECOMMENDED PORTFOLIO MODULE • GAP CLOSING
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid: Resume Certs vs Social optimization */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* RECOMMENDED CERTIFICATIONS */}
        <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm flex flex-col">
          <h4 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-850 dark:text-zinc-100 flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-805 mb-4">
            <Award className="w-5 h-5 text-amber-500" />
            Certifications & Credentials Index
          </h4>

          {certs && certs.length > 0 ? (
            <ul className="space-y-3 flex-1 flex flex-col justify-center">
              {certs.map((c, i) => (
                <li key={i} className="flex gap-2.5 items-start text-xs text-zinc-705 dark:text-zinc-300">
                  <div className="p-1 bg-amber-50 dark:bg-amber-955/20 text-amber-600 rounded-full mt-0.5 animate-pulse">
                    <CircleCheck className="w-3.5 h-3.5" />
                  </div>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-zinc-400 dark:text-zinc-500 italic py-6 text-center flex-1 flex items-center justify-center">
              Existing credentials are well matched. No urgent certification recommended at this stage.
            </p>
          )}
        </div>

        {/* SOCIAL NETWORKS OPTIMIZATION (LinkedIn & GitHub) */}
        <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 group rounded-2xl p-6 shadow-sm flex flex-col space-y-4">
          <h4 className="text-sm font-bold font-sans uppercase tracking-wider text-zinc-850 dark:text-zinc-100 flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-805 mb-1">
            <Sparkles className={`w-5 h-5 ${theme.textBrand}`} />
            Social Profile Alignments
          </h4>

          <div className="space-y-4 text-xs">
            {/* LinkedIn optimization block */}
            {linkedin && linkedin.length > 0 && (
              <div className="space-y-2.5">
                <span className={`font-bold ${theme.textBrand} flex items-center gap-1`}>
                  <Linkedin className="w-3.5 h-3.5 fill-current" />
                  LinkedIn Suggestions
                </span>
                <div className="space-y-2">
                  {linkedin.map((opt, i) => (
                    <div key={i} className="p-2.5 bg-zinc-50 dark:bg-zinc-950/40 rounded-xl border border-zinc-150 dark:border-zinc-805">
                      <strong className="block text-[10px] text-zinc-400 dark:text-zinc-500 uppercase mb-0.5">{opt.section} section:</strong>
                      <p className="text-zinc-650 dark:text-zinc-300 leading-relaxed font-semibold italic">"{opt.suggestion}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* GitHub profile block */}
            {github && github.length > 0 && (
              <div className="space-y-2">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                  <Github className="w-3.5 h-3.5" />
                  GitHub Portfolio Checklist
                </span>
                <ul className="space-y-1.5 list-disc list-inside text-zinc-550 dark:text-zinc-400 font-medium font-medium">
                  {github.map((opt, i) => (
                    <li key={i}>{opt.suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
