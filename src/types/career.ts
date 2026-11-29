export const INTERESTS = [
  "AI / ML",
  "Web Development",
  "Cybersecurity",
  "Cloud / DevOps",
  "Data Engineering",
] as const;

export type Interest = (typeof INTERESTS)[number];

export type Profile = {
  education: string;
  year: string;
  skills: string[];
  interests: Interest[];
  targetRole: string;
  recommendRoles: boolean;
  hoursPerWeek: number;
  targetWeeks: number;
};

export type RoadmapTask = {
  id: string;
  title: string;
  detail: string;
};

export type RoadmapPhase = {
  label: string;
  tasks: RoadmapTask[];
};

export type RoleRecommendation = {
  title: string;
  fitScore: number;
  reason: string;
};

export type InterviewQuestion = {
  question: string;
  context: string;
};

export type InterviewEvaluation = {
  readinessScore: number;
  strengths: string[];
  missingConcepts: string[];
  idealResponse: string;
  fallbackNotice?: string;
};
