import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-8 relative z-10 text-center text-xs text-zinc-400 dark:text-zinc-500">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-semibold">
          © {new Date().getFullYear()} ATS Optima. Real-time recruiter calibration system.
        </p>
        <p className="flex items-center gap-1.5 font-medium">
          Powered securely on Gemini 3.5 & Sandboxed Containers <Heart className="w-3 h-3 text-rose-500 fill-current" />
        </p>
      </div>
    </footer>
  );
}
