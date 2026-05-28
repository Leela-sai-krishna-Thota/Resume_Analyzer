import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { ATSAnalysisData } from "../types";
import { Award, Briefcase, FileBadge, CheckCircle, TrendingUp, AlertTriangle, Lightbulb } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface ScoreCardProps {
  data: ATSAnalysisData;
}

export default function ScoreCard({ data }: ScoreCardProps) {
  const { theme } = useCustomTheme();
  const score = data.atsScore;
  
  // Choose colors based on score
  const getScoreColor = (val: number) => {
    if (val < 50) return "text-rose-600 dark:text-rose-450 stroke-rose-600 dark:stroke-rose-450 bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900";
    if (val < 75) return "text-amber-600 dark:text-amber-450 stroke-amber-600 dark:stroke-amber-450 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900";
    return `text-emerald-600 dark:text-emerald-450 ${theme.percentageRing} bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-950`;
  };

  const getScoreRating = (val: number) => {
    if (val < 50) return "At Risk";
    if (val < 75) return "Compatible Gaps";
    return "Highly Competitive";
  };

  // Build local chart data from Section Analysis data
  const chartData = [
    { name: "Skills", Score: data.sectionAnalysis?.skillsSection?.score || 0, feedback: data.sectionAnalysis?.skillsSection?.feedback },
    { name: "Projects", Score: data.sectionAnalysis?.projectsSection?.score || 0, feedback: data.sectionAnalysis?.projectsSection?.feedback },
    { name: "Experience", Score: data.sectionAnalysis?.experienceSection?.score || 0, feedback: data.sectionAnalysis?.experienceSection?.feedback },
    { name: "Education", Score: data.sectionAnalysis?.educationSection?.score || 0, feedback: data.sectionAnalysis?.educationSection?.feedback },
    { name: "Credentials", Score: data.sectionAnalysis?.certificationsSection?.score || 0, feedback: data.sectionAnalysis?.certificationsSection?.feedback }
  ];

  // Custom colors for bars or thresholds
  const getBarColor = (scoreValue: number) => {
    if (scoreValue < 50) return "#f43f5e"; // Rose 500
    if (scoreValue < 75) return "#f59e0b"; // Amber 500
    // Dynamic theme color for perfect scores
    switch(theme.id) {
      case "indigo": return "#6366f1";
      case "emerald": return "#10b981";
      case "amber": return "#fbbf24";
      case "violet": return "#8b5cf6";
      default: return "#71717a";
    }
  };

  // Radial calculation for animated circular progress meter
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="ats-score-dashboard">
      
      {/* COLUMN 1: Detailed Radial Score Indicator */}
      <div className="md:col-span-12 lg:col-span-5 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 flex flex-col items-center justify-between shadow-sm">
        <div className="text-center w-full">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
            ATS Compatibility Rating
          </span>
          <h3 className="font-sans font-extrabold text-2xl text-zinc-850 dark:text-zinc-100 mt-1">
            Overall Score
          </h3>
        </div>

        {/* Dynamic circular score */}
        <div className="relative flex items-center justify-center my-6">
          <svg className="w-44 h-44 transform -rotate-90">
            {/* Trail circle */}
            <circle
              cx="88"
              cy="88"
              r={radius}
              className="stroke-zinc-100 dark:stroke-zinc-800"
              strokeWidth="12"
              fill="transparent"
            />
            {/* Active circle */}
            <circle
              cx="88"
              cy="88"
              r={radius}
              className={`transition-all duration-1000 ease-out ${getScoreColor(score).split(" ")[1]}`}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          
          <div className="absolute text-center">
            <span className="text-5xl font-sans font-black text-zinc-900 dark:text-white leading-none">
              {score}
            </span>
            <span className="text-sm font-semibold text-zinc-400 block">%</span>
          </div>
        </div>

        <div className="w-full text-center">
          <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full border ${getScoreColor(score).split(" ").slice(2).join(" ")} mb-3`}>
            {getScoreRating(score)}
          </span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
            Calculated utilizing parsed NLP match metrics matching job descriptions securely.
          </p>
        </div>
      </div>

      {/* COLUMN 2: Recharts Sectional Comparison Chart */}
      <div className="md:col-span-12 lg:col-span-7 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
            ATS Section Breakdown
          </span>
          <h3 className="font-sans font-extrabold text-2xl text-zinc-850 dark:text-zinc-100 mt-1 mb-4 flex items-center justify-between">
            <span>Score per Resume Section</span>
            <TrendingUp className={`w-5 h-5 ${theme.textBrand}`} />
          </h3>
        </div>

        <div className="h-56 w-full -ml-4" id="visual-breakdown-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <XAxis 
                dataKey="name" 
                stroke="#71717a" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                domain={[0, 100]} 
                stroke="#71717a" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false} 
                width={25}
              />
              <Tooltip
                cursor={{ fill: "rgba(113, 113, 122, 0.08)" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-zinc-950 text-white p-3 rounded-xl shadow-lg border border-zinc-805 max-w-xs text-xs">
                        <p className="font-bold border-b border-zinc-800 pb-1.5 mb-1.5 flex justify-between items-center">
                          <span>{d.name} Segment</span>
                          <span className={`${theme.textBrand} font-mono`}>{d.Score}%</span>
                        </p>
                        <p className="opacity-90 leading-normal text-zinc-300">{d.feedback}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="Score" radius={[6, 6, 0, 0]} barSize={32}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(entry.Score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-5 gap-2 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-center text-[10px] font-mono font-semibold text-zinc-400">
          {chartData.map((d) => (
            <div key={d.name} className="truncate">
              <span>{d.name}</span>
              <span className="block text-zinc-600 dark:text-zinc-350 font-bold mt-0.5">{d.Score}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* RECRUITER OPINION WRITTEN FEEDBACK */}
      <div className={`md:col-span-12 ${theme.recruiterBorder} border rounded-3xl p-6 shadow-sm transition-all duration-300`}>
        <h4 className={`text-sm font-sans font-black uppercase tracking-wider ${theme.textBrand} flex items-center gap-2 mb-3`}>
          <Lightbulb className={`w-5 h-5 ${theme.recruiterIconBg} animate-bounce`} />
          Senior Recruiter Executive Summary
        </h4>
        <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed prose dark:prose-invert font-medium">
          {data.summary}
        </p>
      </div>

    </div>
  );
}
