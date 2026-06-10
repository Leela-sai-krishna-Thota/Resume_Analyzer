import express from "express";
import path from "path";
import multer from "multer";
import mammoth from "mammoth";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import * as pdfParseNamespace from "pdf-parse";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Configure multer with memory storage and 10MB limit
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === ".pdf" || ext === ".docx") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and DOCX files are allowed!"));
    }
  },
});

// JSON parser
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// In-memory rate limiting map
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 15; // 15 requests per minute

const rateLimiter = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const ip = req.ip || "unknown";
  const now = Date.now();
  const userData = rateLimitMap.get(ip);

  if (!userData) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return next();
  }

  if (now - userData.lastReset > RATE_LIMIT_WINDOW) {
    userData.count = 1;
    userData.lastReset = now;
    return next();
  }

  if (userData.count >= RATE_LIMIT_MAX) {
    return res.status(429).json({
      error: "Too many requests. Please try again after a minute.",
    });
  }

  userData.count += 1;
  next();
};

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined in the environment variables.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Resilient Gemini content generation helper with exponential retries and multiple model fallback
const generateWithRetryAndFallback = async (
  ai: ReturnType<typeof getGeminiClient>,
  contents: string,
  schema: any,
  systemInstruction?: string
) => {
  const models = [
    "gemini-3.5-flash",
    "gemini-3.1-flash-lite",
    "gemini-3.1-pro-preview"
  ];
  let lastError: any = null;

  for (const model of models) {
    console.log(`[Gemini] Attempting content generation with model: ${model}`);
    
    // Attempt up to 2 retries per model if transient error occurs
    const maxRetries = 2;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            systemInstruction,
          },
        });
        
        if (response && response.text) {
          console.log(`[Gemini] Success with model: ${model} on attempt: ${attempt}`);
          return response;
        }
        throw new Error("Received empty or invalid text response from Gemini API.");
      } catch (err: any) {
        lastError = err;
        const errMessage = err?.message || String(err);
        console.error(`[Gemini] Attempt ${attempt} failed with model ${model}:`, errMessage);
        
        // Fast-fail and fallback to next model immediately for:
        // - Non-transient exceptions like bad key, 403, 401, 400, safety block, etc.
        // - Quota/Rate limit errors (429, RESOURCE_EXHAUSTED) as free tier quota might be exhausted.
        // - Model overload/availability errors (503, UNAVAILABLE, high demand) to avoid blocking the user.
        const shouldSkipToNextModel = 
          errMessage.includes("400") || 
          errMessage.includes("401") ||
          errMessage.includes("403") ||
          errMessage.includes("429") ||
          errMessage.includes("503") ||
          errMessage.includes("api key") ||
          errMessage.includes("API_KEY") ||
          errMessage.includes("PERMISSION_DENIED") ||
          errMessage.includes("UNAUTHORIZED") ||
          errMessage.includes("INVALID_ARGUMENT") || 
          errMessage.includes("RESOURCE_EXHAUSTED") ||
          errMessage.includes("UNAVAILABLE") ||
          errMessage.includes("quota") ||
          errMessage.includes("rate limit") ||
          errMessage.includes("high demand") ||
          errMessage.includes("overloaded") ||
          errMessage.includes("temporary") ||
          errMessage.includes("blocked") || 
          errMessage.includes("safety");

        if (shouldSkipToNextModel) {
          console.log(`[Gemini] Error or rate limit indicates we should switch models immediately (${errMessage}). Safe-skipping directly to next model option.`);
          break; // move to next model instantly
        }

        if (attempt < maxRetries) {
          const delay = attempt * 1000;
          console.log(`[Gemini] Backing off for ${delay}ms before next attempt...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
  }

  throw lastError || new Error("All candidate Gemini models and retry attempts have been exhausted.");
};

// Unified Text Content Parser
const parseFileBuffer = async (buffer: Buffer, mimeType: string, filename: string): Promise<string> => {
  const ext = path.extname(filename).toLowerCase();
  
  if (ext === ".pdf" || mimeType === "application/pdf") {
    try {
      // 1. Try modern ts-based PDFParse class instantiation (Mehmet Kozan's pdf-parse v2)
      if (pdfParseNamespace && typeof (pdfParseNamespace as any).PDFParse === "function") {
        const parser = new (pdfParseNamespace as any).PDFParse({ data: buffer });
        try {
          const textResult = await parser.getText();
          await parser.destroy().catch(() => {});
          if (textResult && typeof textResult.text === "string") {
            return textResult.text;
          }
        } catch (innerErr) {
          console.error("PDFParse instance getText failed, trying fallbacks:", innerErr);
          await parser.destroy().catch(() => {});
        }
      }
    } catch (err) {
      console.error("Modern PDFParse class instantiation exception:", err);
    }

    let fn: any = pdfParseNamespace;
    while (fn && typeof fn !== "function" && typeof fn.default !== "undefined") {
      fn = fn.default;
    }
    
    // Fallbacks if it is a module/namespace object
    if (typeof fn !== "function" && fn) {
      if (typeof fn.pdf === "function") {
        fn = fn.pdf;
      } else if (typeof fn.parse === "function") {
        fn = fn.parse;
      } else if (typeof fn.PDFParse === "function") {
        try {
          const parser = new fn.PDFParse({ data: buffer });
          const textResult = await parser.getText();
          await parser.destroy().catch(() => {});
          if (textResult && typeof textResult.text === "string") {
            return textResult.text;
          }
        } catch (innerErr) {
          console.error("Nested PDFParse instance getText failed:", innerErr);
        }
      }
    }

    // Dynamic clean require fallback as a last resort
    if (typeof fn !== "function") {
      try {
        const { createRequire } = await import("module");
        const req = createRequire(import.meta.url);
        const resolvedRequire = req("pdf-parse");
        
        if (resolvedRequire && typeof resolvedRequire.PDFParse === "function") {
          try {
            const parser = new resolvedRequire.PDFParse({ data: buffer });
            const textResult = await parser.getText();
            await parser.destroy().catch(() => {});
            if (textResult && typeof textResult.text === "string") {
              return textResult.text;
            }
          } catch (innerErr) {
            console.error("Dynamic require instance PDFParse failed:", innerErr);
          }
        }

        let rfn = resolvedRequire;
        while (rfn && typeof rfn !== "function" && typeof rfn.default !== "undefined") {
          rfn = rfn.default;
        }
        if (typeof rfn === "function") {
          fn = rfn;
        }
      } catch (err) {
        console.error("Dynamic require fallback failed:", err);
      }
    }
    
    if (typeof fn !== "function") {
      console.error("PDF parsing resolution failed:", {
        typeOfPdfParseNamespace: typeof pdfParseNamespace,
        keys: pdfParseNamespace ? Object.keys(pdfParseNamespace) : null,
        resolvedFnType: typeof fn,
        resolvedFnKeys: fn ? Object.keys(fn) : null,
      });
      throw new Error(`PDF parsing library could not be resolved as a function. It is currently a ${typeof fn}.`);
    }

    const parsedData = await fn(buffer);
    return parsedData.text || "";
  }
  
  if (
    ext === ".docx" || 
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const parsed = await mammoth.extractRawText({ buffer });
    return parsed.value || "";
  }

  throw new Error("Unsupported format. Please upload PDF or DOCX.");
};

// API endpoint for direct parsing (separate step if client prefers)
app.post("/api/parse-resume", rateLimiter, upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Please upload a file." });
    }

    const text = await parseFileBuffer(req.file.buffer, req.file.mimetype, req.file.originalname);
    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "Failed to extract text from file. Please ensure it's not empty or scanned." });
    }

    return res.json({ text });
  } catch (error: any) {
    console.error("Resume parse error:", error);
    return res.status(500).json({ error: error.message || "Failed to parse resume." });
  }
});

// Helper to robustly extract and parse JSON from Gemini's response
const parseGeminiResponse = (text: string) => {
  if (!text) return {};
  let cleaned = text.trim();
  
  // Strip markdown code block wraps of any kind if present
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/, "").trim();
  }
  
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.warn("Standard JSON.parse failed. Attempting robust bracket-based extraction...", e);
    const startIdx = cleaned.indexOf("{");
    const endIdx = cleaned.lastIndexOf("}");
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      try {
        const potentialJson = cleaned.substring(startIdx, endIdx + 1);
        return JSON.parse(potentialJson);
      } catch (innerErr) {
        console.error("Robust block parsing from bracket also failed:", innerErr);
        throw e; // throw the original error
      }
    }
    throw e;
  }
};

// Primary API Endpoint: Unified ATS & Suggestion Checker
app.post("/api/analyze", rateLimiter, upload.single("resume"), async (req, res) => {
  try {
    let resumeText = req.body.resumeText || "";
    const jobDescription = req.body.jobDescription || "";

    if (!jobDescription || jobDescription.trim().length === 0) {
      return res.status(400).json({ error: "Job description is required." });
    }

    // If file is provided, override resumeText with parsed content
    if (req.file) {
      resumeText = await parseFileBuffer(req.file.buffer, req.file.mimetype, req.file.originalname);
    }

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ error: "Please provide resume text or upload a resume file." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are a meticulous ATS (Applicant Tracking System) expert and senior executive recruiter with 15+ years of experience. Analyze the provided resume text against the target job description. Be highly realistic, critical but constructive. Evaluate compatibility, identify gaps, match keywords, and craft improvements. Output in strict JSON format mapping directly to the responseSchema provided.`;

    const userContents = `
Resume text:
"""
${resumeText}
"""

Job Description:
"""
${jobDescription}
"""

Evaluate the resume compatibility against the job description, compute the ATS match score, identify present and missing keywords, suggest section-by-section improvements, provide an optimized professional profile summary, and generate a bespoke targeted cover letter.
    `;

    const response = await generateWithRetryAndFallback(ai, userContents, {
      type: Type.OBJECT,
      required: [
        "atsScore",
        "summary",
        "skillsAnalysis",
        "improvementSuggestions",
        "sectionAnalysis",
        "optimizedSummary",
        "recommendedCertifications",
        "projectRecommendations",
        "actionVerbsImprovements",
        "linkedinOptimization",
        "githubOptimization",
        "coverLetter"
      ],
      properties: {
        atsScore: {
          type: Type.INTEGER,
          description: "The ATS alignment compatibility score from 0 to 100 based on keyword density, skills overlap, and experience level matching."
        },
        summary: {
          type: Type.STRING,
          description: "A comprehensive senior recruiting review summarizing the resume's match for this job description, highlighting major strengths and glaring weaknesses."
        },
        skillsAnalysis: {
          type: Type.OBJECT,
          required: ["keywordMatchPercentage", "matchingSkills", "missingKeywords", "recommendedSkills"],
          properties: {
            keywordMatchPercentage: {
              type: Type.INTEGER,
              description: "Percentage of key skills or credentials matched from the job description (0-100)."
            },
            matchingSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Skills present in both the resume and the job description."
            },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Crucial keywords or tools present in the job description but absent or weak in the resume."
            },
            recommendedSkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["skill", "reason"],
                properties: {
                  skill: { type: Type.STRING },
                  reason: { type: Type.STRING, description: "Actionable reasoning tailored to why this skill is needed for this specific role." }
                }
              },
              description: "High-level tools, methodologies, or soft/hard skills recommended to adopt immediately."
            }
          }
        },
        improvementSuggestions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ["section", "suggestion", "impact"],
            properties: {
              section: { type: Type.STRING, description: "e.g., 'Summary', 'Experience', 'Projects', 'Formatting', 'Skills'" },
              suggestion: { type: Type.STRING, description: "Specific, structural, contextual, actionable revision suggestion." },
              impact: { type: Type.STRING, description: "'High', 'Medium', or 'Low'" }
            }
          },
          description: "A chronological list of specific improvement suggestions for the resume contents."
        },
        sectionAnalysis: {
          type: Type.OBJECT,
          required: ["skillsSection", "projectsSection", "experienceSection", "educationSection", "certificationsSection"],
          properties: {
            skillsSection: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.STRING }
              }
            },
            projectsSection: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.STRING }
              }
            },
            experienceSection: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.STRING }
              }
            },
            educationSection: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.STRING }
              }
            },
            certificationsSection: {
              type: Type.OBJECT,
              required: ["score", "feedback"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.STRING }
              }
            }
          }
        },
        optimizedSummary: {
          type: Type.STRING,
          description: "An elegant, results-oriented, professional summary tailored to match the job description perfectly, utilizing high-impact action verbs and metrics placeholders."
        },
        recommendedCertifications: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Recommended industry certifications or credentials to boost candidate weight (e.g., AWS, PMP, Scrypt, etc.)."
        },
        projectRecommendations: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ["title", "description"],
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING, description: "A comprehensive project skeleton description featuring the target keywords to implement to cover missing skills." }
            }
          },
          description: "Up to 3 project engineering briefs or business project topics to fill candidate knowledge gaps."
        },
        actionVerbsImprovements: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ["original", "improved", "impact"],
            properties: {
              original: { type: Type.STRING, description: "Passive or weak verb statement often seen, such as 'responsible for maintaining...'" },
              improved: { type: Type.STRING, description: "Power verb statement with measurable metrics placeholders, e.g., 'Spearheaded diagnostic analysis... reducing database latencies by [X]%'" },
              impact: { type: Type.STRING, description: "'Strong' or 'Exceptional'" }
            }
          },
          description: "Key action-verb optimizations converting passive phrases into powerful statements."
        },
        linkedinOptimization: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ["section", "suggestion"],
            properties: {
              section: { type: Type.STRING },
              suggestion: { type: Type.STRING }
            }
          },
          description: "LinkedIn bio, about, and experience-description adjustments to align with recruiters searching on LinkedIn."
        },
        githubOptimization: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ["suggestion"],
            properties: {
              suggestion: { type: Type.STRING }
            }
          },
          description: "GitHub profile and portfolio curation hints for advanced developer applications."
        },
        coverLetter: {
          type: Type.STRING,
          description: "A professionally crafted, bespoke cover letter matching this resume to this specific job. Tailor it beautifully, showing custom enthusiasm, high relevance, and leave placeholders [Name], [Contact info] etc."
        }
      }
    }, systemInstruction);

    const parsedData = parseGeminiResponse(response.text || "{}");
    return res.json({
      success: true,
      data: parsedData,
      rawTextLength: resumeText.length
    });
  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    return res.status(500).json({ error: error?.message || "Internal analysis occurred during AI execution." });
  }
});

// Configure Vite middleware in development or serve static folder in production
const setupServerAndVite = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server and Vite development layers booting on port http://localhost:${PORT}`);
  });
};

setupServerAndVite().catch((err) => {
  console.error("Failed to start full stack application server", err);
});
