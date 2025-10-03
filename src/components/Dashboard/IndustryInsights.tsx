import React from 'react';
import { Building2, TrendingUp, Users, DollarSign } from 'lucide-react';
import { useAnalytics } from '../../hooks/useApi';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Industry } from '../../types';

const IndustryInsights: React.FC = () => {
  const { data: analytics, isLoading } = useAnalytics();

  if (isLoading || !analytics) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading industry insights...</p>
        </div>
      </div>
    );
  }

  // Mock growth data since it's not in the API - this is acceptable for now
  const industryGrowth = analytics.industryDistribution.map((industry: Industry) => ({
    ...industry,
    growth: Math.random() * 25 - 5, // Random growth between -5% and 20%
    // In a real app, you might fetch real salary data per industry
    avgSalary: (analytics.avgSalary * (1 + (Math.random() - 0.5) * 0.4)), 
  }));

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#84cc16', '#f97316'];

  const topGrowingIndustries = industryGrowth
    .filter((industry) => industry.growth > 0)
    .sort((a, b) => b.growth - a.growth)
    .slice(0, 6);
  
  const highestPayingIndustry = [...industryGrowth].sort((a,b) => b.avgSalary - a.avgSalary)[0];

  const industryMetrics = [
    {
      title: 'Total Industries',
      value: analytics.industryDistribution.length.toString(),
      change: '+5.2%',
      icon: Building2,
      color: 'blue'
    },
    {
      title: 'Fastest Growing',
      value: topGrowingIndustries[0]?.industry.split(' ')[0] || 'IT',
      change: `+${topGrowingIndustries[0]?.growth.toFixed(1) || '15.3'}%`,
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Highest Paying',
      value: highestPayingIndustry?.industry.split(' ')[0] || 'Banking',
      change: `₹${((highestPayingIndustry?.avgSalary || 1200000) / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: 'purple'
    },
    {
      title: 'Most Hiring',
      value: analytics.industryDistribution[0]?.industry.split(' ')[0] || 'Technology',
      change: `${analytics.industryDistribution[0]?.count || 0} jobs`,
      icon: Users,
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Industry Insights</h2>
            <p className="text-indigo-100 text-lg">
              Comprehensive analysis of industry trends and opportunities
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{analytics.totalJobs.toLocaleString()}</div>
            <div className="text-indigo-200">Total Opportunities</div>
          </div>
        </div>
      </div>

      {/* Industry Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {industryMetrics.map((metric) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600 border-blue-200',
            green: 'bg-green-50 text-green-600 border-green-200',
            purple: 'bg-purple-50 text-purple-600 border-purple-200',
            orange: 'bg-orange-50 text-orange-600 border-orange-200'
          };
          
          return (
            <div key={metric.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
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

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Industry Distribution Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.industryDistribution.slice(0, 8)}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }: { name: string; percentage: number }) => 
                  `${name.split(' ')[0]} ${percentage.toFixed(1)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
                nameKey="industry" // <-- This tells Recharts to use the 'industry' field for the name
              >
                {analytics.industryDistribution.slice(0, 8).map((_entry: Industry, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [value, 'Jobs']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Industry Growth Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Growth Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topGrowingIndustries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="industry" 
                fontSize={12}
                tickFormatter={(value: string) => value.split(' ')[0]}
              />
              <YAxis 
                tickFormatter={(value: number) => `${value.toFixed(0)}%`}
                fontSize={12}
              />
              <Tooltip 
                formatter={(value: number) => [`${value.toFixed(1)}%`, 'Growth']}
                labelStyle={{ color: '#374151' }}
              />
              <Bar dataKey="growth" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default IndustryInsights;