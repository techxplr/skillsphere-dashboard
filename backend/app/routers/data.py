from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from .. import database
from ..services.data_service import DataService
from ..models import schemas

router = APIRouter()

@router.get("/analytics/overview", response_model=schemas.AnalyticsOverview)
def get_dashboard_analytics(db: Session = Depends(database.get_db)):
    """
    Endpoint to retrieve all key metrics for the main dashboard overview.
    """
    service = DataService(db)
    return service.get_analytics_overview()

@router.get("/analytics/geo", response_model=List[schemas.GeoStateDetail])
def get_geographic_analytics(db: Session = Depends(database.get_db)):
    """
    Endpoint for geographic intelligence data, powering the interactive map.
    """
    service = DataService(db)
    return service.get_geo_data()

@router.get("/analytics/salary", response_model=schemas.SalaryAnalyticsResponse)
def get_salary_analytics_data(db: Session = Depends(database.get_db)):
    """
    Endpoint for specific salary analytics page aggregations.
    """
    service = DataService(db)
    return service.get_salary_analytics()

@router.get("/jobs", response_model=schemas.PaginatedJobs)
def get_all_jobs(
    q: Optional[str] = Query(None, description="Search term for role, company, or skills"),
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(20, ge=1, le=100, description="Jobs per page"),
    min_salary: Optional[int] = Query(None),
    max_salary: Optional[int] = Query(None),
    industry: Optional[List[str]] = Query(None),
    experience: Optional[List[str]] = Query(None),
    skill: Optional[List[str]] = Query(None),
    state: Optional[List[str]] = Query(None),
    db: Session = Depends(database.get_db)
):
    """
    Endpoint to retrieve a paginated list of jobs with search and filter functionality.
    """
    service = DataService(db)
    
    filters = {
        "min_salary": min_salary, "max_salary": max_salary,
        "industry": industry, "experience": experience,
        "skill": skill, "state": state
    }
    return service.get_paginated_jobs(q=q, page=page, limit=limit, filters=filters)