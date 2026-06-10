import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle, Trash2, HelpCircle, AlignLeft, ClipboardPaste } from "lucide-react";

interface UploadFormProps {
  onSubmit: (payload: { resumeFile?: File; resumeText?: string; jobDescription: string }) => void;
  loading: boolean;
}

const EXAMPLE_JOB_DESCRIPTION = `Software Engineer / Full Stack Developer
Location: San Francisco, CA (Hybrid)

Role & Responsibilities:
- Design, build, and optimize high-performance, responsive web applications using React.js, TypeScript, and Tailwind CSS.
- Architect and support scalable cloud-native backend systems and microservices using Express, Node.js, and Redis.
- Orchestrate container deployments utilizing Docker and Kubernetes on AWS or GCP infrastructures.
- Build, test, and maintain robust REST APIs and write custom database queries while securing system bounds.
- Collaborate with product designers and engineering teams to model high-availability architectures and integrations.

Qualifications:
- Bachelor's degree in Computer Science or a related technical discipline.
- 3+ years of professional full-stack development experience.
- Deep familiarity with React 18, React hooks, state management, and Tailwind layouts.
- Experience with modern relational databases, Docker, unit testing, and CI/CD pipelines.
- Exceptionally strong problem-solving and software design standards.`;

const EXAMPLE_RESUME_TEXT = `John Doe - Senior Systems Engineer
Phone: (123) 456-7890 | Email: john.doe@email.com | Github: github.com/johndoe

Summary:
Motivated Software Developer with broad experience creating front-end user interfaces and basic web servers. Solid builder interested in learning cloud deployment techniques and modern JavaScript frameworks.

Skills:
- Front-end: HTML, CSS, JavaScript (ES6+), Bootstrap
- Back-end: PHP, SQL, raw Express basics
- Databases: MariaDB, MySQL
- Utilities: Git, Slack, Linux configuration

Professional Experience:
Junior Frontend Developer | TechSolutions Corp (2024 - Present)
- Worked on client-facing retail dashboards using raw CSS and JavaScript.
- Supported old legacy servers and fixed styling bugs.
- Decreased ticket loading times by debugging rendering procedures.

System Specialist | ByteLabs Ltd (2022 - 2024)
- Documented system constraints and drafted software user manuals.
- Created interactive widgets with HTML Canvas.
- Managed standard database backups.

Education:
B.S. in Information Technology
State University, 2022`;

export default function UploadForm({ onSubmit, loading }: UploadFormProps) {
  const [jobDescription, setJobDescription] = useState("");
  const [useTextPaste, setUseTextPaste] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingSteps = [
    "Reading and parsing resume details...",
    "Aligning qualifications with job criteria...",
    "Evaluating hard & soft skills density...",
    "Synthesizing prioritized recruiter recommendations...",
    "Drafting results-focused cover letter..."
  ];

  React.useEffect(() => {
    if (!loading) {
      setLoadingStep(0);
      return;
    }
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % loadingSteps.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [loading]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      validateAndSetFile(selectedFile);
    }
  };

  const validateAndSetFile = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext !== "pdf" && ext !== "docx") {
      setErrorMsg("Error: We only support PDF or DOCX file structures currently.");
      return;
    }
    setErrorMsg("");
    setResumeFile(file);
    setUseTextPaste(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const loadExample = () => {
    setJobDescription(EXAMPLE_JOB_DESCRIPTION);
    setUseTextPaste(true);
    setResumeText(EXAMPLE_RESUME_TEXT);
    setResumeFile(null);
    setErrorMsg("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!jobDescription || jobDescription.trim().length < 50) {
      setErrorMsg("Please write a job description of at least 50 characters to permit sufficient semantic matching.");
      return;
    }

    if (useTextPaste) {
      if (!resumeText || resumeText.trim().length < 100) {
        setErrorMsg("Please paste a descriptive resume text containing prior workspace histories and certifications.");
        return;
      }
      onSubmit({ resumeText, jobDescription });
    } else {
      if (!resumeFile) {
        setErrorMsg("Please drop or browse a PDF/DOCX resume file or choose 'Paste Resume Text' to analyze directly.");
        return;
      }
      onSubmit({ resumeFile, jobDescription });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8" id="analysis-form">
      {errorMsg && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/50 rounded-xl text-rose-700 dark:text-rose-400 text-sm flex items-start gap-2 animate-shake font-medium">
          <span className="font-extrabold text-base leading-none">⚠️</span>
          <div>
            <p className="font-bold">Review required details</p>
            <p className="text-xs opacity-90 mt-0.5">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* Main Grid: Upload Area & JD Input */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: RESUME input selection */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div>
              <h2 className="text-lg font-sans font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-550" />
                Resume Content
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Provide resume file or paste plaintext contents
              </p>
            </div>

            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-950/80 p-1 rounded-lg border border-zinc-200 dark:border-zinc-805">
              <button
                type="button"
                onClick={() => setUseTextPaste(false)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  !useTextPaste
                    ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                File
              </button>
              <button
                type="button"
                onClick={() => setUseTextPaste(true)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  useTextPaste
                    ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                Paste Text
              </button>
            </div>
          </div>

          {!useTextPaste ? (
            /* FILE DRAG AND DROP CONTAINER */
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl cursor-pointer p-8 flex flex-col items-center justify-center min-h-[280px] text-center transition-all ${
                isDragging
                  ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20"
                  : resumeFile
                  ? "border-emerald-500 bg-emerald-50/10 dark:bg-emerald-950/10"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-950/40"
              }`}
              id="drop-zone"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              {!resumeFile ? (
                <>
                  <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 mb-4 transition-transform hover:scale-105">
                    <UploadCloud className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="font-sans font-bold text-zinc-800 dark:text-zinc-100">
                    Drag & Drop Resume File
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-450 mt-1 max-w-sm px-4 leading-normal">
                    Supports Microsoft Word (.docx) or PDF (.pdf) formatted resumes under 10MB
                  </p>
                  <button
                    type="button"
                    className="mt-5 px-4 py-2 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-900 rounded-xl text-xs font-semibold shadow-sm transition-all"
                  >
                    Browse Files
                  </button>
                </>
              ) : (
                <div className="w-full flex flex-col items-center justify-center p-4">
                  <div className="p-4 bg-emerald-100 dark:bg-emerald-950/40 rounded-full mb-3 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30 animate-pulse">
                    <CheckCircle className="w-8 h-8" strokeWidth={2.5} />
                  </div>
                  <p className="font-sans font-semibold text-zinc-800 dark:text-zinc-100 truncate max-w-xs text-sm">
                    {resumeFile.name}
                  </p>
                  <span className="text-xs text-zinc-400 font-mono mt-1">
                    {(resumeFile.size / 1024).toFixed(1)} KB • {resumeFile.name.split(".").pop()?.toUpperCase()}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile();
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/20 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-950/40 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove File
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* PLAINTEXT PASTE FIELD */
            <div className="space-y-2">
              <label htmlFor="resumeText" className="block text-xs font-bold text-zinc-500 dark:text-zinc-450 uppercase tracking-wider">
                Paste Resume Text
              </label>
              <textarea
                id="resumeText"
                rows={11}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste the draft text or raw content of your resume here. Ensure you list experience timeline, skills, education, and credentials thoroughly..."
                className="w-full p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-950/50 focus:ring-2 focus:ring-indigo-550/10 focus:border-indigo-500/80 outline-none font-mono text-xs text-zinc-700 dark:text-zinc-250 transition-all resize-none"
              />
              <div className="flex justify-between items-center text-[10px] text-zinc-400 dark:text-zinc-500 font-mono px-1">
                <span>Min: 100 chars</span>
                <span>Count: {resumeText.length} characters</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: JOB DESCRIPTION input selection */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <div>
              <h2 className="text-lg font-sans font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                <AlignLeft className="w-5 h-5 text-indigo-550" />
                Job Description
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Paste the targets of the company’s job opening
              </p>
            </div>

            <button
              type="button"
              onClick={loadExample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-bold text-indigo-700 dark:text-indigo-400 transition-all cursor-pointer shadow-sm"
              id="btn-demo-data"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              Demo Data
            </button>
          </div>

          <div className="space-y-2">
            <textarea
              id="jobDescription"
              rows={11}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste company duties, requirements, technical skills stacks, credentials needed, or specific objectives expected from candidates..."
              className="w-full p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-950/50 focus:ring-2 focus:ring-indigo-550/10 focus:border-indigo-500/80 outline-none font-mono text-xs text-zinc-700 dark:text-zinc-250 transition-all resize-none"
            />
            <div className="flex justify-between items-center text-[10px] text-zinc-400 dark:text-zinc-500 font-mono px-1">
              <span>Min: 50 chars</span>
              <span>Count: {jobDescription.length} characters</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compile Button */}
      <div className="pt-4 text-center">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-10 py-4 font-semibold rounded-2xl text-white bg-indigo-650 hover:bg-indigo-505 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 dark:disabled:text-zinc-650 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/30 transform hover:-translate-y-0.5 transition-all text-base cursor-pointer inline-flex items-center justify-center gap-2"
          id="btn-analyze-submit"
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-1.5 py-1">
              <div className="inline-flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24 animate-spin-slow">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="font-semibold text-white">Analyzing profile with Gemini AI...</span>
              </div>
              <p className="text-xs text-indigo-200/90 font-mono font-medium animate-pulse max-w-sm sm:max-w-md truncate">
                {loadingSteps[loadingStep]}
              </p>
            </div>
          ) : (
            <>
              Analyze & Evaluate Score
              <CheckCircle className="w-4 h-4 ml-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
