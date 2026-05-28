export type DesignThemeID = "indigo" | "emerald" | "amber" | "violet" | "mono";

export interface ThemeConfig {
  id: DesignThemeID;
  name: string;
  description: string;
  primaryColor: string; // Tailwind keyword like 'indigo' or 'emerald'
  primaryBrand: string; // background of logo block
  logoIconColor: string; // icon colors inside brand badge
  textBrand: string; // colored typography brand label
  btnPrimary: string; // main action CTA styles
  badgeAccent: string; // custom notification labels
  bgBlob1: string; // glowing blob background color
  bgBlob2: string; // glowing blob background color
  gradientSpan: string; // text gradient clip
  borderHover: string; // card hover interactive ring/border
  activeTabClass: string; // dashboard active list indicators
  percentageRing: string; // radial circle score color
  recruiterIconBg: string; // summary lightbulb wrapper
  recruiterBorder: string; // executive summary border/background
}

export const THEME_PRESETS: Record<DesignThemeID, ThemeConfig> = {
  indigo: {
    id: "indigo",
    name: "Indigo Cyber",
    description: "Modern digital layout with elegant Indigo highlighting and Emerald score components.",
    primaryColor: "indigo",
    primaryBrand: "bg-indigo-600 text-white",
    logoIconColor: "text-white",
    textBrand: "text-indigo-600 dark:text-indigo-400",
    btnPrimary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/30",
    badgeAccent: "bg-indigo-50 dark:bg-zinc-900/55 border border-indigo-200/50 dark:border-zinc-800 text-indigo-750 dark:text-indigo-400",
    bgBlob1: "bg-indigo-500/10",
    bgBlob2: "bg-emerald-500/10",
    gradientSpan: "from-indigo-500 via-indigo-400 to-emerald-400",
    borderHover: "hover:border-indigo-200 dark:hover:border-indigo-900 hover:ring-2 hover:ring-indigo-500/5",
    activeTabClass: "text-indigo-600 dark:text-indigo-400 border-indigo-500 dark:border-indigo-400",
    percentageRing: "stroke-indigo-600 dark:stroke-indigo-400",
    recruiterIconBg: "text-indigo-505",
    recruiterBorder: "bg-indigo-50/25 dark:bg-zinc-950/20 border-zinc-200 dark:border-zinc-850/80",
  },
  emerald: {
    id: "emerald",
    name: "Emerald Mint",
    description: "Startup-oriented look featuring fresh mint mints, crisp teals, and smooth forest highlights.",
    primaryColor: "emerald",
    primaryBrand: "bg-emerald-600 text-white",
    logoIconColor: "text-white",
    textBrand: "text-emerald-600 dark:text-emerald-400",
    btnPrimary: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/30",
    badgeAccent: "bg-emerald-50 dark:bg-zinc-900/55 border border-emerald-200/50 dark:border-zinc-800 text-emerald-750 dark:text-emerald-400",
    bgBlob1: "bg-emerald-500/10",
    bgBlob2: "bg-sky-500/10",
    gradientSpan: "from-emerald-500 via-emerald-450 to-teal-400",
    borderHover: "hover:border-emerald-200 dark:hover:border-emerald-900 hover:ring-2 hover:ring-emerald-500/5",
    activeTabClass: "text-emerald-600 dark:text-emerald-400 border-emerald-500 dark:border-emerald-400",
    percentageRing: "stroke-emerald-600 dark:stroke-emerald-400",
    recruiterIconBg: "text-emerald-500",
    recruiterBorder: "bg-emerald-50/10 dark:bg-emerald-950/5 border-emerald-100 dark:border-emerald-900/45",
  },
  amber: {
    id: "amber",
    name: "Cyberpunk Amber",
    description: "Sleek and warning-hot tech vibe focused on amber contrast, safety indicators, and raw industrial orange.",
    primaryColor: "amber",
    primaryBrand: "bg-amber-550 text-black",
    logoIconColor: "text-black",
    textBrand: "text-amber-500 dark:text-amber-400",
    btnPrimary: "bg-amber-500 hover:bg-amber-450 text-zinc-950 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/30 font-bold",
    badgeAccent: "bg-amber-50 dark:bg-zinc-900/55 border border-amber-200/50 dark:border-zinc-800 text-amber-750 dark:text-amber-400",
    bgBlob1: "bg-amber-500/10",
    bgBlob2: "bg-purple-500/10",
    gradientSpan: "from-amber-500 via-orange-450 to-yellow-400",
    borderHover: "hover:border-amber-200 dark:hover:border-amber-900 hover:ring-2 hover:ring-amber-500/5",
    activeTabClass: "text-amber-600 dark:text-amber-400 border-amber-500 dark:border-amber-400",
    percentageRing: "stroke-amber-500 dark:stroke-amber-400",
    recruiterIconBg: "text-amber-500",
    recruiterBorder: "bg-amber-50/10 dark:bg-amber-950/5 border-amber-100 dark:border-amber-900/40",
  },
  violet: {
    id: "violet",
    name: "Amethyst Sleek",
    description: "High-end artful theme blending deep amethyst purple, bright lavender elements, and majestic dark tones.",
    primaryColor: "violet",
    primaryBrand: "bg-violet-600 text-white",
    logoIconColor: "text-white",
    textBrand: "text-violet-600 dark:text-violet-400",
    btnPrimary: "bg-violet-600 hover:bg-violet-505 text-white shadow-lg shadow-violet-600/10 hover:shadow-violet-600/30",
    badgeAccent: "bg-violet-50 dark:bg-zinc-900/55 border border-violet-200/50 dark:border-zinc-800 text-violet-750 dark:text-violet-400",
    bgBlob1: "bg-violet-500/10",
    bgBlob2: "bg-pink-500/10",
    gradientSpan: "from-violet-550 via-purple-400 to-pink-400",
    borderHover: "hover:border-violet-200 dark:hover:border-violet-900 hover:ring-2 hover:ring-violet-500/5",
    activeTabClass: "text-violet-600 dark:text-violet-400 border-violet-500 dark:border-violet-400",
    percentageRing: "stroke-violet-600 dark:stroke-violet-400",
    recruiterIconBg: "text-violet-500",
    recruiterBorder: "bg-violet-50/15 dark:bg-violet-950/5 border-violet-100 dark:border-violet-900/40",
  },
  mono: {
    id: "mono",
    name: "Nord Minimalist",
    description: "Luxury Scandinavian editorial format. Sharp solid 1px borders, high contrast and pure monochrome values.",
    primaryColor: "zinc",
    primaryBrand: "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950",
    logoIconColor: "text-white dark:text-zinc-950",
    textBrand: "text-zinc-900 dark:text-zinc-100",
    btnPrimary: "bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 border border-zinc-200 dark:border-zinc-800",
    badgeAccent: "bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-mono tracking-wider",
    bgBlob1: "bg-zinc-500/5",
    bgBlob2: "bg-zinc-400/5",
    gradientSpan: "from-zinc-900 via-zinc-700 to-zinc-500 dark:from-zinc-100 dark:via-zinc-300 dark:to-zinc-500",
    borderHover: "hover:border-zinc-400 dark:hover:border-zinc-600 hover:ring-1 hover:ring-zinc-400/10",
    activeTabClass: "text-zinc-900 dark:text-zinc-100 border-zinc-900 dark:border-zinc-100",
    percentageRing: "stroke-zinc-900 dark:stroke-white",
    recruiterIconBg: "text-zinc-900 dark:text-zinc-200",
    recruiterBorder: "bg-zinc-50 dark:bg-zinc-900/45 border-zinc-200 dark:border-zinc-800",
  },
};
