import random
from sqlalchemy.orm import Session
from sqlalchemy import text
from typing import List, Dict, Any

class DataService:
    def __init__(self, db: Session):
        self.db = db

    def get_analytics_overview(self) -> Dict[str, Any]:
        """
        Gathers all the necessary data for the main dashboard overview.
        This is a single, optimized query to fetch multiple aggregates.
        """
        # NOTE: For a real-world scenario, this would be a more complex,
        # single query using CTEs for performance. For clarity, we'll use separate queries.

        total_jobs_query = text("SELECT COUNT(*) FROM jobs;")
        total_jobs = self.db.execute(total_jobs_query).scalar_one()

        avg_salary_query = text("SELECT AVG(avg_salary) FROM jobs WHERE avg_salary > 0;")
        avg_salary = self.db.execute(avg_salary_query).scalar_one() or 0

        # Industry Distribution
        industry_dist_query = text("""
            SELECT i.name AS industry, COUNT(j.id) AS count
            FROM jobs j
            JOIN industries i ON j.industry_id = i.id
            GROUP BY i.name
            ORDER BY count DESC
            LIMIT 8;
        """)
        industry_dist_results = self.db.execute(industry_dist_query).fetchall()
        industry_distribution = [
            {"industry": row.industry, "count": row.count, "percentage": (row.count / total_jobs) * 100 if total_jobs > 0 else 0}
            for row in industry_dist_results
        ]

        # State Job Counts
        state_jobs_query = text("""
            SELECT l.state, COUNT(j.id) AS count
            FROM jobs j
            JOIN locations l ON j.location_id = l.id
            WHERE l.state IS NOT NULL
            GROUP BY l.state
            ORDER BY count DESC
            LIMIT 8;
        """)
        state_job_results = self.db.execute(state_jobs_query).fetchall()
        state_job_counts = [
            {"state": row.state, "jobs": row.count, "growth": round(random.uniform(-5.0, 15.0), 1)} # Mock growth
            for row in state_job_results
        ]

        # Top Skills
        top_skills_query = text("""
            SELECT s.name as skill, COUNT(js.job_id) as count
            FROM job_skills js
            JOIN skills s ON js.skill_id = s.id
            GROUP BY s.name
            ORDER BY count DESC
            LIMIT 10;
        """)
        top_skills_results = self.db.execute(top_skills_query).fetchall()
        top_skills = [
            {"skill": row.skill, "count": row.count, "growth": round(random.uniform(-10.0, 20.0), 1)} # Mock growth
            for row in top_skills_results
        ]
        
        # Salary Trends (last 6 months)
        salary_trends_query = text("""
            SELECT 
                to_char(date_trunc('month', posted_date), 'Mon') as month,
                AVG(avg_salary) as avg,
                PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY avg_salary) as median
            FROM jobs
            WHERE posted_date >= date_trunc('month', NOW() - interval '5 months')
            GROUP BY date_trunc('month', posted_date)
            ORDER BY date_trunc('month', posted_date);
        """)
        salary_trends_results = self.db.execute(salary_trends_query).fetchall()
        salary_trends = [dict(row._mapping) for row in salary_trends_results]


        return {
            "totalJobs": total_jobs,
            "avgSalary": avg_salary,
            "industryDistribution": industry_distribution,
            "stateJobCounts": state_job_counts,
            "topSkills": top_skills,
            "salaryTrends": salary_trends,
        }

    def get_paginated_jobs(self, q: str, page: int, limit: int, filters: Dict[str, Any]) -> Dict[str, Any]:
        """
        Retrieves a paginated and searchable list of jobs with dynamic filtering.
        """
        offset = (page - 1) * limit
    
        # --- DYNAMICALLY BUILD WHERE CLAUSES ---
        where_clauses = ["l.state IS NOT NULL AND l.state != 'NaN'"]
        params = {"limit": limit, "offset": offset}

        if q:
            where_clauses.append("""
                (j.job_title_clean ILIKE :search_term OR
                c.name ILIKE :search_term OR
                EXISTS (
                    SELECT 1 FROM job_skills js_search
                    JOIN skills s_search ON js_search.skill_id = s_search.id
                    WHERE js_search.job_id = j.id AND s_search.name ILIKE :search_term
                ))
            """)
            params["search_term"] = f"%{q}%"

        if filters.get("min_salary"):
            where_clauses.append("j.min_salary >= :min_salary")
            params["min_salary"] = filters["min_salary"]
        if filters.get("max_salary") and filters["max_salary"] < 5000000:
            where_clauses.append("j.max_salary <= :max_salary")
            params["max_salary"] = filters["max_salary"]
        if filters.get("industry"):
            where_clauses.append("i.name = ANY(:industry)")
            params["industry"] = filters["industry"]
        if filters.get("state"):
            where_clauses.append("l.state = ANY(:state)")
            params["state"] = filters["state"]
        if filters.get("skill"):
            where_clauses.append("""
                EXISTS (
                    SELECT 1 FROM job_skills js_filter
                    JOIN skills s_filter ON js_filter.skill_id = s_filter.id
                    WHERE js_filter.job_id = j.id AND s_filter.name = ANY(:skill)
                )
            """)
            params["skill"] = filters["skill"]

        # Combine all clauses
        final_where_clause = " AND ".join(where_clauses)
        # -------------------------------------
    
        count_query = text(f"""
            SELECT COUNT(j.id) 
            FROM jobs j 
            LEFT JOIN companies c ON j.company_id = c.id
            LEFT JOIN industries i ON j.industry_id = i.id
            JOIN locations l ON j.location_id = l.id
            WHERE {final_where_clause}
        """)
        total_records = self.db.execute(count_query, params).scalar_one()

        jobs_query = text(f"""
            WITH JobSkills AS (
                SELECT 
                    js.job_id, 
                    array_agg(s.name) as skills
                FROM job_skills js
                JOIN skills s ON js.skill_id = s.id
                GROUP BY js.job_id
            )
            SELECT 
                j.id as "jobId",
                j.job_title_clean as role,
                COALESCE(c.name, 'N/A') as company,
                COALESCE(i.name, 'Uncategorized') as industry,
                l.district as city,
                l.state as state,
                j.min_salary as "min",
                j.max_salary as "max",
                j.posted_date as "postedDate",
                j.min_experience,
                j.max_experience,
                js.skills,
                j.raw_json->>'description' as description
            FROM jobs j
            LEFT JOIN companies c ON j.company_id = c.id
            LEFT JOIN industries i ON j.industry_id = i.id
            JOIN locations l ON j.location_id = l.id
            LEFT JOIN JobSkills js ON j.id = js.job_id
            WHERE {final_where_clause}
            ORDER BY j.posted_date DESC, j.id
            LIMIT :limit OFFSET :offset;
        """)
    
        job_results = self.db.execute(jobs_query, params).fetchall()

        jobs = []
        for row in job_results:
            row_dict = dict(row._mapping)
            min_exp = row_dict.get('min_experience')
            max_exp = row_dict.get('max_experience')
            exp_str = "Not Specified"
            if min_exp is not None and max_exp is not None:
                if max_exp > 8: exp_str = "8+ years"
                elif min_exp >= 5: exp_str = "5-8 years"
                elif min_exp >= 3: exp_str = "3-5 years"
                elif min_exp >= 1: exp_str = "1-3 years"
                else: exp_str = "0-1 years"
        
            job = {
                "jobId": row_dict["jobId"],
                "role": row_dict["role"],
                "company": row_dict["company"],
                "industry": row_dict["industry"],
                "location": {"city": row_dict["city"], "state": row_dict["state"]},
                "salary": {"min": row_dict["min"], "max": row_dict["max"]},
                "postedDate": row_dict["postedDate"].isoformat() if row_dict["postedDate"] else None,
                "experience": exp_str,
                "skills": row_dict["skills"] or [],
                "description": row_dict["description"] or "No description available."
            }
            jobs.append(job)

        return {
            "total": total_records,
            "page": page,
            "limit": limit,
            "totalPages": (total_records + limit - 1) // limit if limit > 0 else 0,
            "jobs": jobs,
        }

    def get_geo_data(self) -> List[Dict[str, Any]]:
        """
        Retrieves job data aggregated by state for the interactive map.
        """
        query = text("""
            WITH StateSkills AS (
                SELECT
                    l.state,
                    s.name as skill,
                    COUNT(j.id) as skill_count,
                    ROW_NUMBER() OVER(PARTITION BY l.state ORDER BY COUNT(j.id) DESC) as rn
                FROM jobs j
                JOIN locations l ON j.location_id = l.id
                JOIN job_skills js ON j.id = js.job_id
                JOIN skills s ON js.skill_id = s.id
                WHERE l.state IS NOT NULL
                GROUP BY l.state, s.name
            ),
            TopStateSkills AS (
                SELECT state, array_agg(skill) as top_skills
                FROM StateSkills
                WHERE rn <= 3
                GROUP BY state
            )
            SELECT 
                l.state,
                COUNT(j.id) as current_jobs,
                COALESCE(AVG(j.avg_salary), 0) as avg_salary,
                tss.top_skills
            FROM jobs j
            JOIN locations l ON j.location_id = l.id
            LEFT JOIN TopStateSkills tss ON l.state = tss.state
            WHERE l.state IS NOT NULL
            GROUP BY l.state, tss.top_skills
            ORDER BY current_jobs DESC;
        """)

        results = self.db.execute(query).fetchall()
        
        geo_data = [
            {
                "state": row.state,
                "currentJobs": row.current_jobs,
                "avgSalary": row.avg_salary,
                "topSkills": row.top_skills or []
            } for row in results
        ]
        return geo_data
    
    def get_salary_analytics(self) -> Dict[str, Any]:
        """
        Gathers specific data aggregates for the Salary Analytics page.
        """
        # Salary by Experience
        exp_query = text("""
            WITH experience_buckets AS (
                SELECT
                    j.id,
                    j.avg_salary,
                    CASE
                        WHEN j.min_experience <= 1 THEN '0-1 years'
                        WHEN j.min_experience > 1 AND j.min_experience <= 3 THEN '1-3 years'
                        WHEN j.min_experience > 3 AND j.min_experience <= 5 THEN '3-5 years'
                        WHEN j.min_experience > 5 AND j.min_experience <= 8 THEN '5-8 years'
                        WHEN j.min_experience > 8 THEN '8+ years'
                        ELSE 'Not Specified'
                    END as experience_group
                FROM jobs j
                WHERE j.avg_salary > 0
            )
            SELECT
                experience_group as experience,
                ROUND(AVG(avg_salary)) as salary,
                COUNT(id) as count
            FROM experience_buckets
            GROUP BY experience_group
            ORDER BY
                CASE experience_group
                    WHEN '0-1 years' THEN 1
                    WHEN '1-3 years' THEN 2
                    WHEN '3-5 years' THEN 3
                    WHEN '5-8 years' THEN 4
                    WHEN '8+ years' THEN 5
                    ELSE 6
                END;
        """)
        salary_by_exp_results = self.db.execute(exp_query).fetchall()
        salary_by_experience = [dict(row._mapping) for row in salary_by_exp_results]

        # Salary by Top Skills
        skill_salary_query = text("""
            WITH top_skills AS (
                SELECT skill_id FROM job_skills GROUP BY skill_id ORDER BY COUNT(*) DESC LIMIT 10
            )
            SELECT
                s.name as skill,
                ROUND(AVG(j.avg_salary)) as salary,
                COUNT(j.id) as count
            FROM jobs j
            JOIN job_skills js ON j.id = js.job_id
            JOIN skills s ON js.skill_id = s.id
            WHERE js.skill_id IN (SELECT skill_id FROM top_skills) AND j.avg_salary > 0
            GROUP BY s.name
            ORDER BY salary DESC;
        """)
        salary_by_skill_results = self.db.execute(skill_salary_query).fetchall()
        salary_by_skills = [dict(row._mapping) for row in salary_by_skill_results]

        return {
            "salaryByExperience": salary_by_experience,
            "salaryBySkills": salary_by_skills
        }