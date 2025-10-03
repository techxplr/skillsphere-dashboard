// This file should contain types that mirror the Pydantic schemas

export interface JobPosting {
  jobId: number;
  role: string;
  company: string;
  industry: string;
  location: {
    city: string | null;
    state: string | null;
  };
  salary: {
    min: number | null;
    max: number | null;
  };
  postedDate: string;
  experience: string;
  skills: string[];
  description: string;
}

export interface PaginatedJobsResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  jobs: JobPosting[];
}


export interface Skill {
  skill: string;
  count: number;
  growth: number;
}

export interface Industry {
  industry: string;
  count: number;
  percentage: number;
}

export interface StateJobCount {
  state: string;
  jobs: number;
  growth: number;
}

export interface SalaryTrendPoint {
    month: string;
    avg: number;
    median: number;
}

export interface AnalyticsData {
  totalJobs: number;
  avgSalary: number;
  industryDistribution: Industry[];
  stateJobCounts: StateJobCount[];
  topSkills: Skill[];
  salaryTrends: SalaryTrendPoint[];
}

export interface GeoStateData {
    state: string;
    currentJobs: number;
    avgSalary: number;
    topSkills: string[];
}

export interface SalaryByExperience {
  experience: string;
  salary: number;
  count: number;
}

export interface SalaryBySkill {
  skill: string;
  salary: number;
  count: number;
}

export interface SalaryAnalyticsData {
  salaryByExperience: SalaryByExperience[];
  salaryBySkills: SalaryBySkill[];
}