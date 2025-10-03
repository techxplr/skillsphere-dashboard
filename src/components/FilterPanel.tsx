import React from 'react';
import { Filter, X, RotateCcw } from 'lucide-react';
import { useUIStore, Filters } from '../store/uiStore';
import { useAnalytics } from '../hooks/useApi';

interface FilterPanelProps {
  closePanel: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ closePanel }) => {
  const { filters, setFilters, resetFilters } = useUIStore();
  const { data: analytics, isLoading } = useAnalytics();

  const industries = analytics?.industryDistribution.map(i => i.industry) || [];
  const experiences = ['0-1 years', '1-3 years', '3-5 years', '5-8 years', '8+ years'];
  const topSkills = analytics?.topSkills.map(s => s.skill).slice(0, 12) || [];
  const states = analytics?.stateJobCounts.map(s => s.state) || [];

  const handleFilterChange = (type: keyof Filters, value: string) => {
    const currentValues = filters[type] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    setFilters({ [type]: newValues });
  };

  const handleSalaryChange = (min: number | null, max: number | null) => {
    setFilters({ salaryRange: [min ?? 0, max ?? 5000000] });
  };

  const activeFiltersCount = Object.values(filters).reduce((count, filterValue) => {
    if (Array.isArray(filterValue)) {
      count += filterValue.length;
    }
    return count;
  }, 0);

  return (
    <aside className="bg-white shadow-lg border-l border-gray-200 w-80 h-screen fixed right-0 top-16 overflow-y-auto z-20">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Filter className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            {activeFiltersCount > 0 && (
              <span className="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
              <button
                onClick={resetFilters}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                title="Reset Filters"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                onClick={closePanel}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                title="Close Panel"
              >
                <X className="h-5 w-5" />
              </button>
          </div>
        </div>

        {isLoading ? <p className="text-sm text-gray-500">Loading filter options...</p> : (
            <>
                {/* Salary Range */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Salary Range (₹)</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.salaryRange[0] || ''}
                        onChange={(e) => handleSalaryChange(Number(e.target.value) || null, filters.salaryRange[1])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.salaryRange[1] === 5000000 ? '' : filters.salaryRange[1] || ''}
                        onChange={(e) => handleSalaryChange(filters.salaryRange[0], Number(e.target.value) || null)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Industry Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Industry</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {industries.map((industry) => (
                      <label key={industry} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.industry.includes(industry)}
                          onChange={() => handleFilterChange('industry', industry)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">{industry}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Experience Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Experience</h4>
                  <div className="space-y-2">
                    {experiences.map((exp) => (
                      <label key={exp} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.experience.includes(exp)}
                          onChange={() => handleFilterChange('experience', exp)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">{exp}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Skills Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Skills</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {topSkills.map((skill) => (
                      <label key={skill} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.skills.includes(skill)}
                          onChange={() => handleFilterChange('skills', skill)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location Filter */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">States</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {states.map((state) => (
                      <label key={state} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.location.includes(state)}
                          onChange={() => handleFilterChange('location', state)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">{state}</span>
                      </label>
                    ))}
                  </div>
                </div>
            </>
        )}
      </div>
    </aside>
  );
};

export default FilterPanel;