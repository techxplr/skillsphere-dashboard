import React, { useState, useEffect } from 'react';
import { Search, MapPin, DollarSign, Calendar, Building2, Users, ExternalLink } from 'lucide-react';
import { useJobs } from '../../hooks/useApi'; 
import { JobPosting } from '../../types';
import { useUIStore } from '../../store/uiStore';
import { useDebounce } from 'use-debounce'; 

const JobListings: React.FC = () => {
  const { filters } = useUIStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500); // Debounce search input
  const jobsPerPage = 20;

  const { data, isLoading, isError, error } = useJobs(currentPage, jobsPerPage, debouncedSearchTerm, filters);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, filters]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading job opportunities...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center p-12 bg-red-50 rounded-lg">
        <h3 className="text-lg font-semibold text-red-800">Error Loading Jobs</h3>
        <p className="text-red-600">{(error as Error).message}</p>
      </div>
    );
  }

  // Data from the API
  const jobs = data?.jobs || [];
  const totalJobs = data?.total || 0;
  const totalPages = data?.totalPages || 0;
  const startIndex = (currentPage - 1) * jobsPerPage;

  const formatSalary = (job: JobPosting) => {
    if (!job.salary.min || !job.salary.max) return 'Not Disclosed';
    const minLakhs = (job.salary.min / 100000).toFixed(1);
    const maxLakhs = (job.salary.max / 100000).toFixed(1);
    return `₹${minLakhs}L - ₹${maxLakhs}L`;
  };

  const getExperienceColor = (experience: string) => {
    if (experience.includes('0-1')) return 'bg-green-100 text-green-700';
    if (experience.includes('1-3')) return 'bg-blue-100 text-blue-700';
    if (experience.includes('3-5')) return 'bg-purple-100 text-purple-700';
    if (experience.includes('5-8')) return 'bg-orange-100 text-orange-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Job Opportunities</h2>
            <p className="text-teal-100 text-lg">
              Explore {totalJobs.toLocaleString()} live job opportunities across India
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{totalJobs.toLocaleString()}</div>
            <div className="text-teal-200">Matching Results</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by role, company, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="text-sm text-gray-600">
            {totalJobs.toLocaleString()} jobs found
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.jobId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            {/* ... JSX for a single job card remains identical to your original file ... */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.role}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Building2 className="h-4 w-4 mr-2" />
                      <span className="font-medium">{job.company}</span>
                      <span className="mx-2">•</span>
                      <span className="text-sm">{job.industry}</span>
                    </div>
                  </div>
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apply
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{job.location.city}, {job.location.state}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="font-medium text-green-600">{formatSalary(job)}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{new Date(job.postedDate).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getExperienceColor(job.experience)}`}>
                      {job.experience}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          +{job.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + jobsPerPage, totalJobs)} of {totalJobs} jobs
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {/* Simple Page Numbers */}
              <div className='text-sm p-2'>Page {currentPage} of {totalPages}</div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* No Results */}
      {!isLoading && jobs.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search criteria or clearing your search.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

export default JobListings;