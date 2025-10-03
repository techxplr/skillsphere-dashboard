import React from 'react';
import { DollarSign, TrendingUp, BarChart3, Users } from 'lucide-react';
import { useAnalytics, useSalaryAnalytics } from '../../hooks/useApi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, ResponsiveContainer } from 'recharts';
import { SalaryBySkill } from '../../types';

const SalaryAnalytics: React.FC = () => {
  const { data: analyticsData, isLoading: isAnalyticsLoading } = useAnalytics();
  const { data: salaryData, isLoading: isSalaryLoading } = useSalaryAnalytics();

  const loading = isAnalyticsLoading || isSalaryLoading;

  if (loading || !analyticsData || !salaryData) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading salary analytics...</p>
        </div>
      </div>
    );
  }
  
  const { avgSalary, salaryTrends, stateJobCounts } = analyticsData;
  const { salaryByExperience, salaryBySkills } = salaryData;
  
  // Sort skills by salary for the "Highest Paying Skills" chart
  const topPayingSkills = [...salaryBySkills].sort((a, b) => b.salary - a.salary);
  const maxSkillSalary = topPayingSkills.length > 0 ? topPayingSkills[0].salary : 0;

  const salaryMetrics = [
    {
      title: 'Median Salary',
      value: `₹${((avgSalary * 0.85) / 100000).toFixed(1)}L`,
      change: '+6.2%',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Entry Level Avg',
      value: `₹${(salaryByExperience[0]?.salary / 100000).toFixed(1)}L`,
      change: '+12.3%',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Senior Level Avg',
      value: `₹${(salaryByExperience[salaryByExperience.length - 1]?.salary / 100000).toFixed(1)}L`,
      change: '+8.7%',
      icon: BarChart3,
      color: 'purple'
    },
    {
      title: 'YoY Growth',
      value: '+15.4%',
      change: '+2.1%',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Salary Analytics</h2>
            <p className="text-green-100 text-lg">
              Comprehensive compensation insights across markets and skills
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">₹{(avgSalary / 100000).toFixed(1)}L</div>
            <div className="text-green-200">Average Salary</div>
          </div>
        </div>
      </div>

      {/* Salary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {salaryMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${
                  metric.color === 'green' ? 'bg-green-100 text-green-600' :
                  metric.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  metric.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm text-green-600 font-medium">{metric.change}</span>
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 text-sm font-medium">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Salary by Experience */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Salary Progression by Experience</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salaryByExperience}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="experience" fontSize={12} />
              <YAxis 
                tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                fontSize={12}
              />
              <Tooltip 
                formatter={(value: number) => [`₹${(value / 100000).toFixed(1)}L`, 'Average Salary']}
                labelStyle={{ color: '#374151' }}
              />
              <Bar dataKey="salary" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Salary Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Salary Trends (6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salaryTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis 
                tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                fontSize={12}
              />
              <Tooltip 
                formatter={(value: number) => [`₹${(value / 100000).toFixed(1)}L`]}
                labelStyle={{ color: '#374151' }}
              />
              <Line 
                type="monotone" 
                dataKey="avg" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                name="Average"
              />
              <Line 
                type="monotone" 
                dataKey="median" 
                stroke="#6366f1" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#6366f1', strokeWidth: 2, r: 3 }}
                name="Median"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Salary by Skills and States */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highest Paying Skills */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Highest Paying Skills</h3>
          <div className="space-y-3">
            {topPayingSkills
              .map((skill: SalaryBySkill, index: number) => (
              <div key={skill.skill} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{skill.skill}</p>
                    <p className="text-sm text-gray-500">{skill.count} positions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">
                    ₹{(skill.salary / 100000).toFixed(1)}L
                  </p>
                  <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                      style={{ width: `${(skill.salary / maxSkillSalary) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Paying States (Data from analytics overview) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Hiring States</h3>
           <div className="space-y-3">
            {stateJobCounts
              .slice(0, 8)
              .map((state, index) => (
              <div key={state.state} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{state.state}</p>
                    <p className="text-sm text-gray-500">{state.jobs} jobs available</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${state.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {state.growth > 0 ? '+' : ''}{state.growth.toFixed(1)}% growth
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalaryAnalytics;