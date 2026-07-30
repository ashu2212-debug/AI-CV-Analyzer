export interface ResumeResult {
  score: number;

  score_breakdown: {
    skills_match: number;
    ats_compatibility: number;
    projects: number;
    resume_quality: number;
  };

  summary: string;

  skills: string[];

  missing_skills: string[];

  strengths: string[];

  weaknesses: string[];

  suggestions: string[];

  recommendations: string[];

  github?: {
    name: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
    location: string;
  };
}