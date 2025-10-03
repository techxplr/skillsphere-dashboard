from pydantic import BaseModel
from typing import List, Optional, Any

# Base schemas
class Skill(BaseModel):
    skill: str
    count: int
    growth: float

class Industry(BaseModel):
    industry: str
    count: int
    percentage: float

class State(BaseModel):
    state: str
    jobs: int
    growth: float

class SalaryTrendPoint(BaseModel):
    month: str
    avg: float
    median: float

class SalaryByExperience(BaseModel):
    experience: str
    salary: float
    count: int

class SalaryBySkill(BaseModel):
    skill: str
    salary: float
    count: int

class StateSalary(BaseModel):
    state: str
    jobs: int
    growth: float
    avgSalary: float

# --- Main Analytics Schema ---
class AnalyticsOverview(BaseModel):
    totalJobs: int
    avgSalary: float
    industryDistribution: List[Industry]
    stateJobCounts: List[State]
    topSkills: List[Skill]
    salaryTrends: List[SalaryTrendPoint]

# --- Job Listing Schemas ---
class JobSalary(BaseModel):
    min: Optional[float]
    max: Optional[float]

class JobLocation(BaseModel):
    city: Optional[str]
    state: Optional[str]

class Job(BaseModel):
    jobId: int
    role: str
    company: str
    industry: str
    location: JobLocation
    salary: JobSalary
    postedDate: Any # Will be a date string
    experience: str
    skills: List[str]
    description: str

class PaginatedJobs(BaseModel):
    total: int
    page: int
    limit: int
    totalPages: int
    jobs: List[Job]

# Geo Analytics Schema
class GeoStateDetail(BaseModel):
    state: str
    currentJobs: int
    avgSalary: float
    topSkills: List[str]

class SalaryByExperience(BaseModel):
    experience: str
    salary: float
    count: int

class SalaryBySkill(BaseModel):
    skill: str
    salary: float
    count: int

class SalaryAnalyticsResponse(BaseModel):
    salaryByExperience: List[SalaryByExperience]
    salaryBySkills: List[SalaryBySkill]