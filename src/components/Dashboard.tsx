import { useState } from "react";
import { ATSAnalysisData } from "../types";
import ScoreCard from "./ScoreCard";
import SkillsPanel from "./SkillsPanel";
import SuggestionsPanel from "./SuggestionsPanel";
import CareerOptimizer from "./CareerOptimizer";
import CoverLetterPanel from "./CoverLetterPanel";
import { useCustomTheme } from "../context/CustomThemeContext";
import { 
  Award, 
  Flame, 
  Sparkles, 
  FolderGit2, 
  Mail, 
  Printer, 
  ArrowLeft, 
  CheckSquare, 
  Share2,
  Lock
} from "lucide-react";

interface DashboardProps {
  data: ATSAnalysisData;
  onClear: () => void;
}

type TabType = "overview" | "skills" | "copywriting" | "career" | "letter";

export default function Dashboard({ data, onClear }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  const tabItems = [
    { id: "overview", label: "Overview & Score", icon: Award },
    { id: "skills", label: "Skills Gaps", icon: Flame },
    { id: "copywriting", label: "Copywriting Engine", icon: Sparkles },
    { id: "career", label: "Social & Growth", icon: FolderGit2 },
    { id: "letter", label: "Cover Letter Draft", icon: Mail },
  ] as const;

  const handleDownloadPDFReport = () => {
    // Generate a beautiful formatted report window
    const reportWindow = window.open("", "_blank");
    if (!reportWindow) return;

    const formattedSuggestions = data.improvementSuggestions
      .map(s => `<li><strong>[${s.section}] (Impact: ${s.impact})</strong>: ${s.suggestion}</li>`)
      .join("");

    const formattedSkills = data.skillsAnalysis.matchingSkills
      .map(s => `<span style="display:inline-block;padding:4px 8px;background:#e2e8f0;margin:4px;border-radius:4px;font-size:12px;">${s}</span>`)
      .join("");

    const formattedMissing = data.skillsAnalysis.missingKeywords
      .map(s => `<span style="display:inline-block;padding:4px 8px;background:#fecaca;margin:4px;border-radius:4px;font-size:12px;color:#b91c1c;">${s}</span>`)
      .join("");

    reportWindow.document.write(`
      <html>
        <head>
          <title>ATS Analysis Report - Optima AI</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 40px; color: #334155; line-height: 1.6; }
            .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
            .score-circle { display: inline-block; width: 100px; height: 100px; border-radius: 50%; background: #e0f2fe; text-align: center; line-height: 100px; font-size: 32px; font-weight: bold; color: #0369a1; }
            h1 { margin: 0; color: #1e1b4b; }
            h2 { color: #4338ca; margin-top: 30px; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px; }
            .optimized-summary { background: #f8fafc; padding: 20px; border-left: 4px solid #4f46e5; font-style: italic; }
            @media print {
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="margin-bottom:20px; text-align:right;">
            <button onclick="window.print()" style="padding:10px 20px; background:#4f46e5; color:white; border:none; cursor:pointer; border-radius:8px; font-weight:bold;">
              Print / Save PDF
            </button>
          </div>
          <div class="header">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h1>Resume ATS Calibration Assessment</h1>
                <p>Powered by ATS Optima AI Engine</p>
              </div>
              <div class="score-circle">${data.atsScore}%</div>
            </div>
          </div>

          <h2>Recruiter Executive Verdict</h2>
          <p>${data.summary}</p>

          <h2>Optimized Resume Summary Draft</h2>
          <p class="optimized-summary">"${data.optimizedSummary}"</p>

          <h2>Matched Present Keywords</h2>
          <div>${formattedSkills || "None detected"}</div>

          <h2>Glaring Missing Keywords</h2>
          <div>${formattedMissing || "None identified"}</div>

          <h2>Actionable Suggestions</h2>
          <ul>${formattedSuggestions}</ul>

          <p style="margin-top:50px; text-align:center; font-size:12px; color:#94a3b8;">
            ATS Assessment Report Generated on ${new Date().toLocaleDateString(undefined, { dateStyle: "long" })}
          </p>
        </body>
      </html>
    `);

    reportWindow.document.close();
  };

  const { theme } = useCustomTheme();

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-tab-container">
      
      {/* Dashboard Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 rounded-3xl shadow-sm transition-colors duration-300">
        <button
          onClick={onClear}
          className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-white transition-all cursor-pointer"
          id="btn-back-dashboard"
        >
          <ArrowLeft className="w-4 h-4" />
          Re-Analyze Job Application
        </button>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleDownloadPDFReport}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4.5 py-2.5 ${theme.btnPrimary} text-xs font-bold rounded-2xl cursor-pointer transition-all text-center`}
            id="btn-download-pdf-report"
          >
            <Printer className="w-4 h-4" />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Tabs list navigation bar */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-px">
        <div className="flex flex-wrap sm:flex-nowrap gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
          {tabItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 px-4 py-3 rounded-t-2xl text-xs font-bold border-t-2 cursor-pointer transition-all whitespace-nowrap ${
                  isActive
                    ? `bg-white dark:bg-[#09090b] ${theme.activeTabClass} shadow-sm`
                    : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900/30"
                }`}
                id={`tab-button-${tab.id}`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels content wrapper */}
      <div className="transition-all duration-300">
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in" id="panel-overview">
            <ScoreCard data={data} />
          </div>
        )}

        {activeTab === "skills" && (
          <div className="animate-fade-in" id="panel-skills">
            <SkillsPanel skills={data.skillsAnalysis} />
          </div>
        )}

        {activeTab === "copywriting" && (
          <div className="animate-fade-in" id="panel-copywriting">
            <SuggestionsPanel
              suggestions={data.improvementSuggestions}
              actionVerbs={data.actionVerbsImprovements}
              optimizedSummary={data.optimizedSummary}
            />
          </div>
        )}

        {activeTab === "career" && (
          <div className="animate-fade-in" id="panel-career">
            <CareerOptimizer
              projects={data.projectRecommendations}
              linkedin={data.linkedinOptimization}
              github={data.githubOptimization}
              certs={data.recommendedCertifications}
            />
          </div>
        )}

        {activeTab === "letter" && (
          <div className="animate-fade-in" id="panel-letter">
            <CoverLetterPanel coverLetter={data.coverLetter} />
          </div>
        )}
      </div>

    </div>
  );
}
