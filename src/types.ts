export interface ImprovementSuggestion {
  section: string;
  suggestion: string;
  impact: "High" | "Medium" | "Low";
}

export interface RecommendedSkill {
  skill: string;
  reason: string;
}

export interface SkillsAnalysis {
  keywordMatchPercentage: number;
  matchingSkills: string[];
  missingKeywords: string[];
  recommendedSkills: RecommendedSkill[];
}

export interface SectionBreakdown {
  score: number;
  feedback: string;
}

export interface SectionAnalysis {
  skillsSection: SectionBreakdown;
  projectsSection: SectionBreakdown;
  experienceSection: SectionBreakdown;
  educationSection: SectionBreakdown;
  certificationsSection: SectionBreakdown;
}

export interface ProjectRecommendation {
  title: string;
  description: string;
}

export interface ActionVerbImprovement {
  original: string;
  improved: string;
  impact: string;
}

export interface LinkedInOptimization {
  section: string;
  suggestion: string;
}

export interface GithubOptimization {
  suggestion: string;
}

export interface ATSAnalysisData {
  atsScore: number;
  summary: string;
  skillsAnalysis: SkillsAnalysis;
  improvementSuggestions: ImprovementSuggestion[];
  sectionAnalysis: SectionAnalysis;
  optimizedSummary: string;
  recommendedCertifications: string[];
  projectRecommendations: ProjectRecommendation[];
  actionVerbsImprovements: ActionVerbImprovement[];
  linkedinOptimization: LinkedInOptimization[];
  githubOptimization: GithubOptimization[];
  coverLetter: string;
}

export interface AnalysisResponse {
  success: boolean;
  data: ATSAnalysisData;
  rawTextLength: number;
}
