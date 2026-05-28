import { useState } from "react";
import { Copy, Check, FileCheck, Landmark, Printer, Mail } from "lucide-react";
import { useCustomTheme } from "../context/CustomThemeContext";

interface CoverLetterPanelProps {
  coverLetter: string;
}

export default function CoverLetterPanel({ coverLetter }: CoverLetterPanelProps) {
  const [copied, setCopied] = useState(false);
  const { theme } = useCustomTheme();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const handlePrint = () => {
    // Elegant system-native element printing
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Cover Letter - Tailored Draft</title>
            <style>
              body {
                font-family: 'Helvetica Neue', Arial, sans-serif;
                padding: 40px;
                color: #1e293b;
                line-height: 1.6;
              }
              .letter-container {
                max-width: 650px;
                margin: 0 auto;
                white-space: pre-wrap;
              }
            </style>
          </head>
          <body>
            <div class="letter-container">${coverLetter.replace(/\n/g, "<br>")}</div>
            <script>
              window.onload = function() {
                window.print();
                window.close();
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="space-y-6" id="cover-letter-panel">
      <div className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-sans font-bold text-zinc-850 dark:text-zinc-100 flex items-center gap-2">
            <Mail className={`w-5 h-5 ${theme.textBrand} animate-pulse`} />
            Tailored Cover Letter
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Bespoke cover letter written to map your exact resume strengths to the job's focal requirements.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleCopy}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-zinc-250 dark:border-zinc-700 bg-white hover:bg-zinc-50 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-350 rounded-xl cursor-pointer shadow-sm transition-all"
            id="btn-copy-cover-letter"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Copied Letter
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Letter
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 ${theme.btnPrimary} text-xs font-bold text-white rounded-xl cursor-pointer transition-all`}
            id="btn-print-cover-letter"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Cover Letter
          </button>
        </div>
      </div>

      {/* Decorative Letter sheet representation */}
      <div className="bg-zinc-50 dark:bg-zinc-950/30 border border-zinc-200 dark:border-zinc-850 p-6 sm:p-12 rounded-3xl shadow-inner max-w-3xl mx-auto overflow-hidden relative">
        {/* Subtle page background decoration */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Landmark className="w-48 h-48" />
        </div>
        
        <div className="bg-white dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 p-8 sm:p-12 shadow-sm rounded-2xl relative z-10 select-text">
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-semibold">
            {coverLetter}
          </pre>
        </div>
      </div>
    </div>
  );
}
