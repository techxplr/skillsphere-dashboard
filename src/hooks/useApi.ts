import { useQuery } from '@tanstack/react-query';
import { keepPreviousData } from '@tanstack/react-query';
import apiClient from '../services/apiClient';
import { AnalyticsData, PaginatedJobsResponse, GeoStateData, SalaryAnalyticsData } from '../types';
import { Filters } from '../store/uiStore';

// API fetching functions
const fetchAnalytics = async (): Promise<AnalyticsData> => {
  const { data } = await apiClient.get('/analytics/overview');
  return data;
};

const fetchJobs = async (page: number, limit: number, searchTerm: string, filters: Filters): Promise<PaginatedJobsResponse> => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  if (searchTerm) {
    params.append('q', searchTerm);
  }
  
  if (filters.salaryRange[0] > 0) params.append('min_salary', filters.salaryRange[0].toString());
  if (filters.salaryRange[1] < 5000000) params.append('max_salary', filters.salaryRange[1].toString());
  filters.industry.forEach(val => params.append('industry', val));
  filters.experience.forEach(val => params.append('experience', val));
  filters.skills.forEach(val => params.append('skill', val));
  filters.location.forEach(val => params.append('state', val));

  const { data } = await apiClient.get(`/jobs?${params.toString()}`);
  return data;
};

const fetchGeoData = async (): Promise<GeoStateData[]> => {
    const { data } = await apiClient.get('/analytics/geo');
    return data;
}

// Custom Hooks for components
export const useAnalytics = () => {
  return useQuery({
    queryKey: ['analyticsOverview'],
    queryFn: fetchAnalytics,
  });
};

export const useJobs = (page: number, limit: number, searchTerm: string, filters: Filters) => {
  return useQuery<PaginatedJobsResponse, Error>({
    queryKey: ['jobs', { page, limit, searchTerm, filters }],
    queryFn: () => fetchJobs(page, limit, searchTerm, filters),
    placeholderData: keepPreviousData,
  });
};

export const useGeoData = () => {
    return useQuery({
        queryKey: ['geoData'],
        queryFn: fetchGeoData,
    });
};


const fetchSalaryAnalytics = async (): Promise<SalaryAnalyticsData> => {
    const { data } = await apiClient.get('/analytics/salary');
    return data;
};

export const useSalaryAnalytics = () => {
    return useQuery<SalaryAnalyticsData, Error>({
        queryKey: ['salaryAnalytics'],
        queryFn: fetchSalaryAnalytics,
    });
};