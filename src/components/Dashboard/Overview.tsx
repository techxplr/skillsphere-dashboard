import React from 'react';
import { TrendingUp, TrendingDown, Users, Building2, MapPin, DollarSign } from 'lucide-react';
import { useAnalytics } from '../../hooks/useApi'; // <-- UPDATED: Using our React Query hook

const Overview: React.FC = () => {
  // --- UPDATED: Fetching real data with React Query ---
  // We rename 'data' to 'analytics' to match the existing variable names in the component.
  const { data: analytics, isLoading, isError } = useAnalytics();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading real job market data...</p>
        </div>
      </div>
    );
  }

  if (isError || !analytics) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center p-8 bg-red-50 rounded-lg">
                <h3 className="text-lg font-semibold text-red-800">Failed to Load Dashboard</h3>
                <p className="text-red-600">Could not fetch job market data. Please try again later.</p>
            </div>
        </div>
    );
  }

  const statsCards = [
    {
      title: 'Total Job Opportunities',
      value: analytics.totalJobs.toLocaleString(),
      change: '+12.5%', // Note: This is a static/mocked value
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Average Salary',
      value: `₹${(analytics.avgSalary / 100000).toFixed(1)}L`,
      change: '+8.2%', // Note: This is a static/mocked value
      trend: 'up',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Active Industries',
      value: analytics.industryDistribution.length.toString(),
      change: '+3.1%', // Note: This is a static/mocked value
      trend: 'up',
      icon: Building2,
      color: 'purple'
    },
    {
      title: 'Top Locations',
      value: analytics.stateJobCounts.length.toString(),
      change: '+5.7%', // Note: This is a static/mocked value
      trend: 'up',
      icon: MapPin,
      color: 'orange'
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">SkillSphere Intelligence Dashboard</h1>
            <p className="text-blue-100 text-lg">
              Real-time insights into India's job market for university placement teams
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">
              {new Date().toLocaleDateString('en-IN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            <div className="text-blue-200">Last updated: Just now</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className={`flex items-center text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="h-4 w-4 mr-1" />
                  {stat.change}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Key Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Skills */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most In-Demand Skills</h3>
          <div className="space-y-3">
            {analytics.topSkills.slice(0, 8).map((skill, index) => (
              <div key={skill.skill} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-semibold mr-3">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-900">{skill.skill}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">{skill.count.toLocaleString()} jobs</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    skill.growth > 0 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {skill.growth > 0 ? '+' : ''}{skill.growth.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Distribution</h3>
          <div className="space-y-3">
            {analytics.industryDistribution.slice(0, 8).map((industry, index) => (
              <div key={industry.industry} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3" style={{
                    backgroundColor: `hsl(${(index * 45)}, 70%, 60%)` // Using a simpler color progression
                  }}></div>
                  <span className="font-medium text-gray-900">{industry.industry}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">{industry.count.toLocaleString()} jobs</span>
                  <span className="text-xs text-gray-500">
                    {industry.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top States */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Job Markets by State</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {analytics.stateJobCounts.slice(0, 8).map((state) => (
            <div key={state.state} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors duration-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{state.state}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  state.growth > 0 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {state.growth > 0 ? '+' : ''}{state.growth.toFixed(1)}%
                </span>
              </div>
              <p className="text-2xl font-bold text-blue-600">{state.jobs.toLocaleString()}</p>
              <p className="text-sm text-gray-500">job opportunities</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;