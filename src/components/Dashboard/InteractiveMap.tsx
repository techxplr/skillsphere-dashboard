import React, { useState } from 'react';
import { useGeoData } from '../../hooks/useApi';
import { GeoStateData } from '../../types';

const InteractiveMap: React.FC = () => {
  const { data: stateData, isLoading } = useGeoData();
  const [selectedState, setSelectedState] = useState<string | null>(null);

  if (isLoading || !stateData) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading geographic data...</p>
        </div>
      </div>
    );
  }

  const maxJobs = Math.max(...stateData.map(s => s.currentJobs), 0);

  const getColorIntensity = (jobCount: number): string => {
    if (maxJobs === 0) return '#dbeafe';
    const intensity = jobCount / maxJobs;
    if (intensity > 0.8) return '#1e40af'; // Deep blue
    if (intensity > 0.6) return '#3b82f6'; // Blue
    if (intensity > 0.4) return '#60a5fa'; // Light blue
    if (intensity > 0.2) return '#93c5fd'; // Very light blue
    return '#dbeafe'; // Lightest blue
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Geographic Intelligence</h2>
            <p className="text-gray-600 mt-1">Interactive map showing job distribution across Indian states</p>
          </div>
          <button
            onClick={() => setSelectedState(null)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Reset Selection
          </button>
        </div>

        {selectedState && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900">Selected: {selectedState}</h3>
            <p className="text-blue-700 text-sm">
              Click on other states to explore or reset to view all data
            </p>
          </div>
        )}
      </div>

      {/* Map Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Interactive Map Placeholder - RESTORED */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 h-full flex items-center justify-center border-2 border-dashed border-blue-200">
               <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive India Map</h3>
                <p className="text-gray-600 mb-4">Click on states below or in the list to explore job opportunities</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-md mx-auto">
                  {stateData.slice(0, 6).map((state: GeoStateData) => (
                    <button
                      key={state.state}
                      onClick={() => setSelectedState(state.state)}
                      className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                        selectedState === state.state
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                      }`}
                    >
                      {state.state}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* State Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">State Rankings by Job Count</h3>
            <div className="space-y-3 h-96 overflow-y-auto pr-2">
              {stateData
                .map((state: GeoStateData) => (
                <div
                  key={state.state}
                  onClick={() => setSelectedState(state.state)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                    selectedState === state.state
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">{state.state}</span>
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: getColorIntensity(state.currentJobs) }}
                    ></div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">{state.currentJobs.toLocaleString()}</span> jobs
                    </p>
                    <p className="text-sm text-gray-600">
                      Avg Salary: <span className="font-medium">₹{(state.avgSalary / 100000).toFixed(1)}L</span>
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {state.topSkills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend - RESTORED */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Job Density Legend</h3>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Low</span>
            <div className="flex space-x-1">
              {['#dbeafe', '#93c5fd', '#60a5fa', '#3b82f6', '#1e40af'].map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>
            <span className="text-sm text-gray-600">High</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;