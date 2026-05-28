import { motion } from "motion/react";
import { Award, CheckCircle2, Cpu, ShieldAlert, Sparkles, Zap } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface LandingHeroProps {
  onScrollToUpload: () => void;
}

export default function LandingHero({ onScrollToUpload }: LandingHeroProps) {
  const { theme } = useCustomTheme();

  return (
    <div className="relative overflow-hidden py-16 sm:py-24 border-b border-zinc-100 dark:border-zinc-800/50">
      {/* Decorative ambient blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-40 dark:opacity-20">
        <div className={`absolute top-12 left-10 w-72 h-72 ${theme.bgBlob1} rounded-full blur-3xl transition-all duration-700`} />
        <div className={`absolute top-24 right-10 w-72 h-72 ${theme.bgBlob2} rounded-full blur-3xl transition-all duration-700`} />
      </div>

      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-1.5 px-3 py-1 ${theme.badgeAccent} rounded-full text-xs font-semibold mb-6 shadow-sm uppercase tracking-wider transition-all duration-300`}
        >
          <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
          <span>Advanced Recruiter-Grade AI Integration</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]"
        >
          Match Your Resume to <br />
          <span className={`bg-gradient-to-r ${theme.gradientSpan} bg-clip-text text-transparent italic transition-all duration-700`}>
            Perfect Job Alignment
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-350 max-w-2xl mx-auto leading-relaxed"
        >
          Upload your resume, paste any JD, and let our deep-learning parsing parser optimize your ATS rating, detect keywords, write tailored cover letters, and upgrade credentials.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={onScrollToUpload}
            className={`px-8 py-4 ${theme.btnPrimary} font-bold rounded-xl transform hover:-translate-y-0.5 transition-all text-base flex items-center justify-center gap-2 cursor-pointer duration-300`}
            id="hero-cta-button"
          >
            Start Scoring Instantly
            <Zap className="w-4 h-4 text-amber-300" />
          </button>
        </motion.div>

        {/* Feature badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className={`flex flex-col items-center p-5 bg-white dark:bg-zinc-900/55 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm ${theme.borderHover} transition-all duration-300`}>
            <Cpu className={`w-8 h-8 ${theme.id === 'indigo' || theme.id === 'violet' ? theme.textBrand : 'text-indigo-505 dark:text-indigo-400'} mb-3`} />
            <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200">Gemini 3.5 Engine</span>
            <p className="text-xs text-zinc-400 dark:text-zinc-450 mt-1 text-center font-medium">Highly contextual parsing</p>
          </div>

          <div className={`flex flex-col items-center p-5 bg-white dark:bg-zinc-900/55 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm ${theme.borderHover} transition-all duration-300`}>
            <Award className="w-8 h-8 text-emerald-500 mb-3" />
            <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200">ATS Match Scoring</span>
            <p className="text-xs text-zinc-400 dark:text-zinc-450 mt-1 text-center font-medium font-medium">Recruiter metrics index</p>
          </div>

          <div className={`flex flex-col items-center p-5 bg-white dark:bg-zinc-900/55 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm ${theme.borderHover} transition-all duration-300`}>
            <CheckCircle2 className="w-8 h-8 text-amber-500 mb-3" />
            <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200">Keyword Optimizer</span>
            <p className="text-xs text-zinc-400 dark:text-zinc-450 mt-1 text-center font-medium">Identify missing phrases</p>
          </div>

          <div className={`flex flex-col items-center p-5 bg-white dark:bg-zinc-900/55 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm ${theme.borderHover} transition-all duration-300`}>
            <ShieldAlert className="w-8 h-8 text-purple-500 mb-3" />
            <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200">Cover Letter Gen</span>
            <p className="text-xs text-zinc-400 dark:text-zinc-450 mt-1 text-center font-medium">Tailored printable drafts</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
