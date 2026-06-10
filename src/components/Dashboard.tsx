import { useState } from "react";
import { ATSAnalysisData } from "../types";
import ScoreCard from "./ScoreCard";
import SkillsPanel from "./SkillsPanel";
import SuggestionsPanel from "./SuggestionsPanel";
import CareerOptimizer from "./CareerOptimizer";
import CoverLetterPanel from "./CoverLetterPanel";
import { useCustomTheme } from "../context/CustomThemeContext";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { 
  Award, 
  Flame, 
  Sparkles, 
  FolderGit2, 
  Mail, 
  Printer, 
  Download,
  ArrowLeft, 
  CheckSquare, 
  Share2,
  Lock,
  Loader2
} from "lucide-react";

interface DashboardProps {
  data: ATSAnalysisData;
  onClear: () => void;
}

type TabType = "overview" | "skills" | "copywriting" | "career" | "letter";

export default function Dashboard({ data, onClear }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const tabItems = [
    { id: "overview", label: "Overview & Score", icon: Award },
    { id: "skills", label: "Skills Gaps", icon: Flame },
    { id: "copywriting", label: "Copywriting Engine", icon: Sparkles },
    { id: "career", label: "Social & Growth", icon: FolderGit2 },
    { id: "letter", label: "Cover Letter Draft", icon: Mail },
  ] as const;

  const handleDownloadPDFReport = async () => {
    setIsGeneratingPDF(true);
    try {
      const element = document.getElementById("ats-report-pdf-template");
      if (!element) {
        setIsGeneratingPDF(false);
        return;
      }

      // Generate PDF using html2canvas and jsPDF with scaling
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF("p", "mm", "a4");
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
      heightLeft -= pageHeight;

      // Add subsequent pages if the content overflows A4 height
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
        heightLeft -= pageHeight;
      }

      pdf.save(`ATS_Calibration_Report_${data.atsScore}.pdf`);
    } catch (error) {
      console.error("PDF generation error:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const { theme } = useCustomTheme();

  return (
    <>
      {/* Interactive Desktop/Mobile Layout (Fully Hidden during Browser Print) */}
      <div className="space-y-8 animate-fade-in print:hidden" id="dashboard-tab-container">
        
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

          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
            {/* System Print Action Button */}
            <button
              onClick={() => window.print()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4.5 py-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-850 dark:text-zinc-200 text-xs font-bold rounded-2xl cursor-pointer transition-all text-center border border-zinc-200 dark:border-zinc-800"
              id="btn-print-direct"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>

            {/* Direct High-Fidelity PDF Download Button */}
            <button
              onClick={handleDownloadPDFReport}
              disabled={isGeneratingPDF}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4.5 py-2.5 ${theme.btnPrimary} text-xs font-bold rounded-2xl cursor-pointer transition-all text-center disabled:opacity-50 disabled:cursor-not-allowed`}
              id="btn-download-pdf-report"
            >
              {isGeneratingPDF ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isGeneratingPDF ? "Generating PDF..." : "Download PDF Report"}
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

      {/* High-Fidelity Print-Only / PDF Render View */}
      <div 
        id="ats-report-pdf-template"
        className="absolute left-[-9999px] top-0 w-[850px] bg-white text-slate-900 font-sans p-10 leading-relaxed text-sm print:relative print:left-0 print:w-auto print:p-0"
      >
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            body {
              background-color: white !important;
              color: #0f172a !important;
              padding: 0 !important;
              margin: 0 !important;
            }
            .page-break {
              page-break-before: always !important;
              break-before: page !important;
            }
          }
        `}} />
        
        {/* Report Header */}
        <div className="border-b-2 border-slate-200 pb-6 mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-indigo-650 tracking-tight" style={{ color: '#4f46e5' }}>OPTIMA AI</h1>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">ATS Resume Assessment Matrix</p>
          </div>
          <div className="border border-indigo-200 bg-indigo-50 rounded-2xl px-6 py-3 text-center" style={{ background: '#f5f3ff', border: '1px solid #ddd6fe' }}>
            <span className="text-4xl font-extrabold text-indigo-600 block leading-none" style={{ color: '#4f46e5', fontSize: '36px' }}>{data.atsScore}%</span>
            <span className="text-[9px] font-bold text-indigo-700 uppercase tracking-wide mt-1 block" style={{ color: '#6b21a8' }}>ATS Compatibility</span>
          </div>
        </div>

        {/* 1. Executive Summary */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>1. Executive Summary & Verdict</h2>
          <div className="bg-slate-50 border-l-4 border-indigo-500 p-4 rounded-r-xl text-slate-700 text-xs" style={{ background: '#f8fafc', borderLeft: '4.5px solid #4f46e5' }}>
            {data.summary}
          </div>
        </div>

        {/* 2. Resume Section Alignment */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>2. Resume Section Alignment</h2>
          <div className="border border-slate-200 rounded-2xl p-5 space-y-4" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
            {[
              { label: "Skills Section Relevance", val: data.sectionAnalysis.skillsSection },
              { label: "Projects Integration", val: data.sectionAnalysis.projectsSection },
              { label: "Professional Experience Chronology", val: data.sectionAnalysis.experienceSection },
              { label: "Education Detail Alignment", val: data.sectionAnalysis.educationSection },
              { label: "Certifications Verification", val: data.sectionAnalysis.certificationsSection },
            ].map((sec, idx) => (
              <div key={idx} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0" style={{ borderBottom: '1px dashed #f1f5f9' }}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-slate-750 text-xs">{sec.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-600 font-mono">{sec.val.score}%</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{sec.val.feedback}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="page-break"></div>

        {/* 3. Keyword Alignment Analysis */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>3. Keyword Alignment Analysis</h2>
          <div className="grid grid-cols-2 gap-5 mb-5">
            <div className="border border-slate-150 rounded-2xl p-4" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-50 pb-2 mb-3">Present Keywords Matched ({data.skillsAnalysis.matchingSkills.length})</h3>
              <div className="flex flex-wrap gap-1.5 animate-none">
                {data.skillsAnalysis.matchingSkills.map((s, idx) => (
                  <span key={idx} className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded" style={{ background: '#eef2ff', color: '#4338ca' }}>{s}</span>
                ))}
                {data.skillsAnalysis.matchingSkills.length === 0 && <span className="text-xs text-slate-400 italic">No matches detected.</span>}
              </div>
            </div>
            <div className="border border-slate-150 rounded-2xl p-4" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
              <h3 className="text-[10px] font-bold text-rose-500 uppercase tracking-wider border-b border-slate-50 pb-2 mb-3">Missing Keywords Found ({data.skillsAnalysis.missingKeywords.length})</h3>
              <div className="flex flex-wrap gap-1.5 animate-none">
                {data.skillsAnalysis.missingKeywords.map((s, idx) => (
                  <span key={idx} className="bg-rose-50 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded" style={{ background: '#fef2f2', color: '#b91c1c' }}>{s}</span>
                ))}
                {data.skillsAnalysis.missingKeywords.length === 0 && <span className="text-xs text-slate-400 italic">No missing metrics.</span>}
              </div>
            </div>
          </div>

          <div className="border border-slate-150 rounded-2xl p-5" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
            <h3 className="text-[11px] font-bold text-slate-705 uppercase tracking-wider border-b border-slate-50 pb-2 mb-4">Required Learning Roadmap</h3>
            <div className="space-y-4">
              {data.skillsAnalysis.recommendedSkills.map((s, idx) => (
                <div key={idx} className="border-b border-slate-50 pb-3 last:border-0 last:pb-0" style={{ borderBottom: '1px dashed #f1f5f9' }}>
                  <h4 className="text-xs font-bold text-indigo-600" style={{ color: '#4f46e5' }}>{s.skill}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{s.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Priority Actions & Adjustments */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>4. Priority Actions & Adjustments</h2>
          <div className="border border-slate-150 rounded-2xl p-5" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
            <ul className="space-y-3">
              {data.improvementSuggestions.map((s, idx) => (
                <li key={idx} className="flex gap-2.5 items-start border-b border-slate-50 pb-3 last:border-0 last:pb-0" style={{ borderBottom: '1px solid #f1f5f9', display: 'flex' }}>
                  <span className={`text-[8.5px] font-bold text-white px-1.5 py-0.5 rounded uppercase ${
                    s.impact === "High" ? "bg-red-500" : s.impact === "Medium" ? "bg-amber-500" : "bg-blue-500"
                  }`} style={{ color: 'white', background: s.impact === "High" ? '#ef4444' : s.impact === "Medium" ? '#d97706' : '#2563eb' }}>{s.impact}</span>
                  <div className="text-xs text-slate-700">
                    <strong>[${s.section}]</strong> — <span>{s.suggestion}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="page-break"></div>

        {/* 5. Copywriting & Action-Verb Engine */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>5. Copywriting & Action-Verb Engine</h2>
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-xl text-slate-700 text-xs italic mb-4" style={{ background: '#faf5ff', borderLeft: '4.5px solid #a855f7' }}>
            <strong className="text-purple-700 block font-bold not-italic text-[10px] uppercase tracking-wide mb-1">Optimized Profile Summary Draft:</strong>
            "{data.optimizedSummary}"
          </div>

          <div className="border border-slate-150 rounded-2xl p-5 space-y-3" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
            <h3 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider border-b border-slate-100 pb-2 mb-2">Verb Impact Upgrades</h3>
            {data.actionVerbsImprovements.map((v, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg" style={{ background: '#f8fafc', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', borderRadius: '8px', marginBottom: '8px' }}>
                <div>
                  <span className="text-[8px] font-bold text-slate-400 block uppercase mb-1">Original (Passive/Weak)</span>
                  <span className="text-xs text-slate-400 line-through block leading-tight">{v.original}</span>
                </div>
                <div>
                  <span className="text-[8px] font-bold text-teal-605 block uppercase mb-1 font-semibold" style={{ color: '#0d9488' }}>Improved (Action-Oriented)</span>
                  <span className="text-xs text-slate-700 font-bold block leading-tight" style={{ color: '#111827' }}>{v.improved}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Career Optimization */}
        <div className="mb-8">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>6. Career Optimization</h2>
          <div className="grid grid-cols-2 gap-5" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="border border-slate-150 rounded-2xl p-5" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
              <h3 className="text-xs font-bold text-slate-705 uppercase tracking-wider border-b border-slate-100 pb-2 mb-3">Social Optimizations</h3>
              <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-wide mb-1" style={{ color: '#0077b5' }}>LinkedIn Profile</h4>
              <div className="space-y-2 mb-4">
                {data.linkedinOptimization.map((l, idx) => (
                  <div key={idx} className="text-xs leading-relaxed">
                    <strong>{l.section}:</strong> <span className="text-slate-600">{l.suggestion}</span>
                  </div>
                ))}
              </div>
              
              <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wide mb-1 pt-3 border-t border-slate-100" style={{ borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>GitHub Portfolio</h4>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 mt-1">
                {data.githubOptimization.map((g, idx) => (
                  <li key={idx}>{g.suggestion}</li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-150 rounded-2xl p-5 space-y-4" style={{ border: '1px solid #f1f5f9', borderRadius: '12px' }}>
              <div>
                <h3 className="text-xs font-bold text-slate-705 uppercase tracking-wider border-b border-slate-100 pb-2 mb-2">Credentials Recommendations</h3>
                <div className="flex flex-wrap gap-1">
                  {data.recommendedCertifications.map((c, idx) => (
                    <span key={idx} className="bg-indigo-50 text-indigo-700 text-[9.5px] font-bold px-2 py-0.5 rounded" style={{ background: '#eef2ff', color: '#4338ca' }}>{c}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-705 uppercase tracking-wider border-b border-slate-100 pb-2 mb-2">Gap-filling Project Specs</h3>
                <div className="space-y-3">
                  {data.projectRecommendations.map((p, idx) => (
                    <div key={idx} className="bg-slate-50 p-2.5 rounded-lg border-l-2 border-cyan-500" style={{ background: '#fafafa', borderLeft: '3px solid #06b6d4' }}>
                      <h4 className="text-[11px] font-bold text-slate-800 leading-tight">{p.title}</h4>
                      <p className="text-[10.5px] text-slate-500 leading-normal mt-0.5">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="page-break"></div>

        {/* 7. Bespoke Targeted Cover Letter */}
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4" style={{ borderBottom: '1px solid #f1f5f9' }}>7. Bespoke Targeted Cover Letter</h2>
          <div className="border border-slate-150 rounded-2xl p-6 bg-slate-50 text-xs font-mono text-slate-600 leading-relaxed whitespace-pre-wrap" style={{ fontFamily: 'Courier, monospace', padding: '24px', background: '#fdfdfd', border: '1px solid #f1f5f9' }}>
            {data.coverLetter}
          </div>
        </div>

        <div className="mt-8 text-center border-t border-slate-100 pt-4 text-[10px] text-slate-400" style={{ marginTop: '30px', borderTop: '1px solid #f1f5f9', paddingTop: '15px' }}>
          Generated via Optima AI • Confidentially calibrated ATS Assessment Matrix
        </div>
      </div>
    </>
  );
}
