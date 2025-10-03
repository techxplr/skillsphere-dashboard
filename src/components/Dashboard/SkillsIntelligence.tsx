import React from 'react';
import { TrendingUp, TrendingDown, Zap, Target } from 'lucide-react';
import { useAnalytics } from '../../hooks/useApi'; // <-- UPDATED: Using our React Query hook

const SkillsIntelligence: React.FC = () => {
  // --- UPDATED: Fetching real data with React Query ---
  // We rename 'data' to 'analytics' to minimize changes in the JSX below
  const { data: analytics, isLoading } = useAnalytics();

  if (isLoading || !analytics) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading skills intelligence...</p>
        </div>
      </div>
    );
  }

  // This logic now works perfectly with the real data from the API
  const emergingSkills = analytics.topSkills.filter(skill => skill.growth > 5).slice(0, 6);
  const decliningSkills = analytics.topSkills.filter(skill => skill.growth < -2).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Skills Intelligence</h2>
            <p className="text-purple-100 text-lg">
              Strategic insights into market demand and skill evolution
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{analytics.topSkills.length}</div>
            <div className="text-purple-200">Skills Tracked</div>
          </div>
        </div>
      </div>

      {/* Skills Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <TrendingUp className="h-6 w-6" />
            </div>
            <span className="text-sm text-green-600 font-medium">Growing</span>
          </div>
          <div className="space-y-1">
            <p className="text-gray-500 text-sm font-medium">Emerging Skills</p>
            <p className="text-2xl font-bold text-gray-900">{emergingSkills.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Zap className="h-6 w-6" />
            </div>
            <span className="text-sm text-blue-600 font-medium">Stable</span>
          </div>
          <div className="space-y-1">
            <p className="text-gray-500 text-sm font-medium">Core Skills</p>
            <p className="text-2xl font-bold text-gray-900">
              {analytics.topSkills.filter(s => Math.abs(s.growth) <= 5).length}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <TrendingDown className="h-6 w-6" />
            </div>
            <span className="text-sm text-red-600 font-medium">Declining</span>
          </div>
          <div className="space-y-1">
            <p className="text-gray-500 text-sm font-medium">Legacy Skills</p>
            <p className="text-2xl font-bold text-gray-900">{decliningSkills.length}</p>
          </div>
        </div>
      </div>

      {/* Top Skills Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most In-Demand Skills */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Most In-Demand Skills</h3>
            <Target className="h-5 w-5 text-blue-600" />
          </div>
          <div className="space-y-4">
            {analytics.topSkills.slice(0, 10).map((skill, index) => (
              <div key={skill.skill} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{skill.skill}</p>
                    <p className="text-sm text-gray-500">{skill.count.toLocaleString()} job openings</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`flex items-center text-sm font-medium ${
                    skill.growth > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {skill.growth > 0 ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 mr-1" />
                    )}
                    {Math.abs(skill.growth).toFixed(1)}%
                  </div>
                  <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${(skill.count / analytics.topSkills[0].count) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Categories */}
        <div className="space-y-6">
          {/* Emerging Skills */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Emerging Skills (&gt;5% Growth)</h3>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div className="space-y-3">
              {emergingSkills.map((skill) => (
                <div key={skill.skill} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{skill.skill}</p>
                    <p className="text-sm text-gray-600">{skill.count.toLocaleString()} jobs</p>
                  </div>
                  <div className="text-green-600 font-semibold">
                    +{skill.growth.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Recommendations */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📚 Curriculum Recommendations</h3>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold text-purple-700 mb-2">High Priority</h4>
                <p className="text-sm text-gray-600 mb-2">Focus on these rapidly growing skills:</p>
                <div className="flex flex-wrap gap-2">
                  {emergingSkills.slice(0, 3).map((skill) => (
                    <span key={skill.skill} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                      {skill.skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-700 mb-2">Foundation Skills</h4>
                <p className="text-sm text-gray-600 mb-2">Maintain strong coverage of core skills:</p>
                <div className="flex flex-wrap gap-2">
                  {analytics.topSkills.slice(0, 4).map((skill) => (
                    <span key={skill.skill} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {skill.skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsIntelligence;