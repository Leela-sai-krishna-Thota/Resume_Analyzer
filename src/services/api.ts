import axios from "axios";
import { AnalysisResponse } from "../types";

export interface AnalyzePayload {
  resumeFile?: File;
  resumeText?: string;
  jobDescription: string;
}

export const analyzeResume = async ({
  resumeFile,
  resumeText,
  jobDescription,
}: AnalyzePayload): Promise<AnalysisResponse> => {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);

  if (resumeFile) {
    formData.append("resume", resumeFile);
  } else if (resumeText) {
    formData.append("resumeText", resumeText);
  }

  const response = await axios.post<AnalysisResponse>("/api/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};
