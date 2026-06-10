import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import LandingHero from "./components/LandingHero";
import UploadForm from "./components/UploadForm";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import { analyzeResume } from "./services/api";
import { ATSAnalysisData } from "./types";
import { useCustomTheme } from "./context/CustomThemeContext";
import { Cpu, CheckCircle, ArrowRight, CornerDownRight, Landmark } from "lucide-react";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ATSAnalysisData | null>(null);
  const [errorText, setErrorText] = useState("");

  const uploadSectionRef = useRef<HTMLDivElement>(null);

  const { theme } = useCustomTheme();

  // Synchronize CSS class with dark mode state
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const scrollToInput = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAnalysisSubmit = async (payload: {
    resumeFile?: File;
    resumeText?: string;
    jobDescription: string;
  }) => {
    setLoading(true);
    setErrorText("");
    try {
      const response = await analyzeResume(payload);
      if (response && response.success && response.data) {
        setAnalysisResult(response.data);
        // Scroll to window top immediately after rendering the dashboard
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const fallbackMsg = (response as any)?.error || (response as any)?.message || "Recruiter engine failed to return formatted score cards. Please try again.";
        setErrorText(fallbackMsg);
      }
    } catch (err: any) {
      console.error("Analysis api error:", err);
      // Retrieve friendly rate limiter or node error response
      const serverMsg = err.response?.data?.error || err.response?.data?.message || err.message || "Failed to reach ATS parsed analyzer.";
      setErrorText(serverMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setErrorText("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? "bg-[#09090b] text-zinc-100 dark" : "bg-zinc-50 text-zinc-900"
    }`}>
      {/* Navbar segment */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onReset={handleReset}
        hasResult={analysisResult !== null}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {analysisResult ? (
          /* ACTIVE INTERACTIVE RESULTS DASHBOARD VIEW */
          <div className="space-y-6">
            <Dashboard data={analysisResult} onClear={handleReset} />
          </div>
        ) : (
          /* STANDARD LANDING PAGE & UPLOAD AREA VIEW */
          <div className="space-y-20">
            {/* Hero Banner with CTA scroll triggers */}
            <LandingHero onScrollToUpload={scrollToInput} />

            {/* How It Works block layout */}
            <section className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden transition-colors duration-350">
              <div className={`absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 ${
                theme.id === "emerald"
                  ? "bg-emerald-500/10"
                  : theme.id === "amber"
                  ? "bg-amber-500/10"
                  : theme.id === "violet"
                  ? "bg-violet-500/10"
                  : theme.id === "mono"
                  ? "bg-zinc-500/10"
                  : "bg-indigo-500/10"
              } rounded-full blur-3xl pointer-events-none`} />
              
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${theme.textBrand}`}>
                  Instructional Roadmap
                </span>
                <h2 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight text-slate-850 dark:text-zinc-100 mt-1">
                  How does the AI analysis calibrate?
                </h2>
                <p className="text-sm text-slate-500 dark:text-zinc-450 max-w-lg mx-auto leading-normal mt-2">
                  Follow three simple steps to unlock tailored recruiter improvements and optimized metrics drafts.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-start gap-4">
                  <div className={`px-3 py-1.5 rounded-xl shadow-sm text-sm font-extrabold ${
                    theme.id === "mono"
                      ? "bg-zinc-100 dark:bg-zinc-850 text-zinc-800 dark:text-zinc-200"
                      : theme.id === "indigo"
                      ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400"
                      : theme.id === "emerald"
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400"
                      : theme.id === "amber"
                      ? "bg-amber-50 dark:bg-amber-955/20 text-amber-705 dark:text-amber-400"
                      : "bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-400"
                  }`}>
                    01
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-800 dark:text-zinc-200">
                      Submit Your Resume
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                      Upload any Microsoft Word or PDF resume file, or directly paste raw content if drafting off-hand.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className={`px-3 py-1.5 rounded-xl shadow-sm text-sm font-extrabold ${
                    theme.id === "mono"
                      ? "bg-zinc-100 dark:bg-zinc-850 text-zinc-800 dark:text-zinc-200"
                      : theme.id === "indigo"
                      ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400"
                      : theme.id === "emerald"
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400"
                      : theme.id === "amber"
                      ? "bg-amber-50 dark:bg-amber-955/20 text-amber-705 dark:text-amber-400"
                      : "bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-400"
                  }`}>
                    02
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-805 dark:text-zinc-200">
                      Paste Target Job Requirements
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                      Insert targeted job description requirements from company listings to evaluate comparative synergy.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className={`px-3 py-1.5 rounded-xl shadow-sm text-sm font-extrabold ${
                    theme.id === "mono"
                      ? "bg-zinc-100 dark:bg-zinc-850 text-zinc-800 dark:text-zinc-200"
                      : theme.id === "indigo"
                      ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400"
                      : theme.id === "emerald"
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400"
                      : theme.id === "amber"
                      ? "bg-amber-50 dark:bg-amber-955/20 text-amber-705 dark:text-amber-400"
                      : "bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-400"
                  }`}>
                    03
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-slate-805 dark:text-zinc-200">
                      Audit Gaps & Download Drafts
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                      Receive ATS match grades, active/passive copywriting edits, gap projects suggestions, and tailored cover letters.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Input & Form workspace card */}
            <div
              ref={uploadSectionRef}
              className="scroll-mt-24 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-sm transition-colors duration-350"
              id="calibration-workspace-container"
            >
              <div className="max-w-xl mb-6">
                <h3 className="font-sans font-extrabold text-2xl text-slate-850 dark:text-zinc-100">
                  Begin Calibration Dashboard
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                  Ensure you fill out both parameters thoroughly. For rapid trial testing, toggle the "Demo Data" button inside the job description header to prefill a high-quality candidate profile within seconds.
                </p>
              </div>

              {/* General error message box */}
              {errorText && (
                <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/25 border border-rose-150 dark:border-rose-900/50 rounded-2xl text-rose-700 dark:text-rose-400 text-xs leading-normal animate-shake flex items-start gap-2 font-semibold">
                  <span>⚠️</span>
                  <div>
                    <p className="font-bold">Execution Block</p>
                    <p className="text-[11px] opacity-90 mt-0.5">{errorText}</p>
                  </div>
                </div>
              )}

              {/* Centralized Upload system form */}
              <UploadForm onSubmit={handleAnalysisSubmit} loading={loading} />
            </div>

            {/* In Depth features showcase explanation */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
              <div className="flex flex-col justify-center space-y-4">
                <span className={`text-xs font-mono font-bold uppercase tracking-wider ${theme.textBrand}`}>
                  Architectural Standard
                </span>
                <h3 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight text-slate-850 dark:text-zinc-100">
                  Why is matching ATS parameters crucial?
                </h3>
                <p className="text-sm text-slate-600 dark:text-zinc-450 leading-relaxed">
                  Over 95% of Fortune 500 companies process incoming candidates via automated filters. If your resume format relies on complex visual styles, multi-column tables, or lacks exact keyword density overlap, you face high risk of immediate rejection in the parsing database.
                </p>
                <div className="space-y-2.5 pt-2 text-xs font-semibold text-slate-705 dark:text-zinc-350">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Eliminates visual multi-column parsing failures in database software.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Calculates realistic, contextual resume scores aligned with recruiters eyes.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Prepares customized cover letters and optimized bios within seconds.</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-inner relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Landmark className="w-64 h-64 text-zinc-800" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-zinc-500 block uppercase mb-1">
                    Recruiter Tip
                  </span>
                  <blockquote className="text-base text-slate-755 dark:text-zinc-300 italic font-medium leading-relaxed">
                    "Recruiters scan individual resumes for less than 6.5 seconds. If they don't locate the target skills, tools, or metric-based impact statements within the first paragraph, they swap to the next applicant instantly. Alignment is everything."
                  </blockquote>
                </div>
                <div className="flex items-center gap-3.5 pt-6 border-t border-slate-250 dark:border-zinc-800 mt-6 mt-auto">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm ${
                    theme.id === "mono"
                      ? "bg-zinc-800"
                      : theme.id === "indigo"
                      ? "bg-indigo-500"
                      : theme.id === "emerald"
                      ? "bg-emerald-505"
                      : theme.id === "amber"
                      ? "bg-amber-500"
                      : "bg-violet-500"
                  }`}>
                    SC
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-850 dark:text-zinc-200">Sarah Jenkins</h5>
                    <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">Principal Recruiter, TalentMatch Partners</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Footer segment */}
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
