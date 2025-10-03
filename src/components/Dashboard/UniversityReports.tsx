import React, { useState } from 'react';
import { FileText, Download, Calendar, Users, TrendingUp, BarChart3, Filter, Mail } from 'lucide-react';
import { useAnalytics } from '../../hooks/useApi';

const UniversityReports: React.FC = () => {
  const { data: analytics, isLoading } = useAnalytics();
  const [selectedReport, setSelectedReport] = useState('placement');
  const [dateRange, setDateRange] = useState('monthly'); // This state is now used

  if (isLoading || !analytics) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading university reports...</p>
        </div>
      </div>
    );
  }

  const reportTypes = [
    { id: 'placement', title: 'Placement Intelligence Report', description: 'Comprehensive analysis for placement teams', icon: Users, color: 'blue' },
    { id: 'market', title: 'Market Trends Analysis', description: 'Industry and skill demand insights', icon: TrendingUp, color: 'green' },
    { id: 'salary', title: 'Compensation Benchmarking', description: 'Salary analysis by role and location', icon: BarChart3, color: 'purple' },
    { id: 'skills', title: 'Skills Gap Assessment', description: 'Curriculum alignment recommendations', icon: Filter, color: 'orange' }
  ];

  const generateReportData = () => {
    return {
      reportType: selectedReport,
      dateRange: dateRange, // Include the selected date range in the report data
      generatedDate: new Date().toLocaleDateString('en-IN'),
      totalJobs: analytics.totalJobs,
      avgSalary: analytics.avgSalary,
      topStates: analytics.stateJobCounts.slice(0, 5),
      topSkills: analytics.topSkills.slice(0, 10),
      topIndustries: analytics.industryDistribution.slice(0, 8),
      salaryTrends: analytics.salaryTrends,
      recommendations: [
        `Focus on ${analytics.topSkills[0]?.skill} and ${analytics.topSkills[1]?.skill} training programs`,
        `Strengthen partnerships with companies in ${analytics.stateJobCounts[0]?.state} and ${analytics.stateJobCounts[1]?.state}`,
        'Develop cloud computing and DevOps curriculum',
        'Enhance soft skills training for better placement outcomes'
      ]
    };
  };

  const handleDownloadReport = (format: 'pdf' | 'excel') => {
    const reportData = generateReportData();
    console.log(`Downloading ${selectedReport} report in ${format} format:`, reportData);
    
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `skillsphere-${selectedReport}-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleScheduleReport = () => {
    alert('Report scheduling feature will be available in the next update. You will receive weekly reports via email.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white">
          <div className="flex items-center justify-between">
              <div>
                  <h2 className="text-3xl font-bold mb-2">University Reports</h2>
                  <p className="text-blue-100 text-lg">
                      Generate comprehensive reports for placement teams and academic planning
                  </p>
              </div>
              <div className="text-right">
                  <div className="text-2xl font-bold">{new Date().toLocaleDateString('en-IN')}</div>
                  <div className="text-blue-200">Report Generation Date</div>
              </div>
          </div>
      </div>

      {/* Report Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTypes.map((report) => {
          const Icon = report.icon;
          const isSelected = selectedReport === report.id;
          return (
            <button
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              <div className={`inline-block p-3 rounded-lg mb-4 ${
                report.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                report.color === 'green' ? 'bg-green-100 text-green-600' :
                report.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                'bg-orange-100 text-orange-600'
              }`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{report.title}</h3>
              <p className="text-sm text-gray-600">{report.description}</p>
            </button>
          );
        })}
      </div>

      {/* Report Configuration and Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {/* --- SECTION RESTORED --- */}
          <div className="flex flex-wrap items-center justify-between mb-6 border-b border-gray-200 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">Report Configuration</h3>
            <div className="flex items-center space-x-2">
              <label htmlFor="date-range-select" className="text-sm font-medium text-gray-600">Date Range:</label>
              <select
                id="date-range-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
              >
                <option value="weekly">Last 7 Days</option>
                <option value="monthly">Last 30 Days</option>
                <option value="quarterly">Last 90 Days</option>
                <option value="yearly">Last Year</option>
              </select>
            </div>
          </div>
          {/* --- END RESTORED SECTION --- */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Report Preview Section */}
              <div className="lg:col-span-2 space-y-6">
                  {/* Report Summary */}
                  <div className="border border-gray-200 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Key Metrics Summary for "{dateRange}"</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                              <div className="text-2xl font-bold text-blue-600">{analytics.totalJobs.toLocaleString()}</div>
                              <div className="text-sm text-gray-600">Total Jobs</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                              <div className="text-2xl font-bold text-green-600">₹{(analytics.avgSalary / 100000).toFixed(1)}L</div>
                              <div className="text-sm text-gray-600">Avg Salary</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                              <div className="text-2xl font-bold text-purple-600">{analytics.topSkills.length}</div>
                              <div className="text-sm text-gray-600">Skills Tracked</div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 rounded-lg">
                              <div className="text-2xl font-bold text-orange-600">{analytics.stateJobCounts.length}</div>
                              <div className="text-sm text-gray-600">States Covered</div>
                          </div>
                      </div>
                  </div>

                  {/* Strategic Recommendations */}
                  <div className="border border-gray-200 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Strategic Recommendations</h4>
                      <ul className="space-y-2 text-gray-700 text-sm">
                          <li className="flex items-start">
                            <span className="mr-2 mt-1">📊</span>
                            <span>Focus curriculum development on high-demand skills like <strong>{analytics.topSkills[0]?.skill}</strong> and <strong>{analytics.topSkills[1]?.skill}</strong>.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="mr-2 mt-1">📈</span>
                            <span>Target industry partnerships in the <strong>{analytics.industryDistribution[0]?.industry}</strong> sector, which represents {analytics.industryDistribution[0]?.percentage.toFixed(1)}% of the job market.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="mr-2 mt-1">📍</span>
                            <span>Strengthen placement outreach in key markets such as <strong>{analytics.stateJobCounts[0]?.state}</strong>, which has the highest number of opportunities.</span>
                          </li>
                      </ul>
                  </div>
              </div>

              {/* Actions Panel */}
              <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Download Report</h4>
                      <div className="space-y-3">
                          <button onClick={() => handleDownloadReport('pdf')} className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                              <Download className="h-4 w-4 mr-2" />
                              Download as PDF
                          </button>
                          <button onClick={() => handleDownloadReport('excel')} className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200">
                              <FileText className="h-4 w-4 mr-2" />
                              Download as Excel
                          </button>
                      </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Automation</h4>
                      <div className="space-y-3">
                          <button onClick={handleScheduleReport} className="w-full flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200">
                              <Calendar className="h-4 w-4 mr-2" />
                              Schedule Reports
                          </button>
                          <button onClick={() => alert('Feature coming soon!')} className="w-full flex items-center justify-center px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200">
                              <Mail className="h-4 w-4 mr-2" />
                              Email Alerts
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default UniversityReports;