import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import FilterPanel from './components/FilterPanel';
import Overview from './components/Dashboard/Overview';
import InteractiveMap from './components/Dashboard/InteractiveMap';
import SkillsIntelligence from './components/Dashboard/SkillsIntelligence';
import SalaryAnalytics from './components/Dashboard/SalaryAnalytics';
import IndustryInsights from './components/Dashboard/IndustryInsights';
import UniversityReports from './components/Dashboard/UniversityReports';
import JobListings from './components/Dashboard/JobListings';
import { Filter } from 'lucide-react';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 300000, // 5 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [showFilters, setShowFilters] = useState(false);

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      case 'map':
        return <InteractiveMap />;
      case 'skills':
        return <SkillsIntelligence />;
      case 'salary':
        return <SalaryAnalytics />;
      case 'industries':
        return <IndustryInsights />;
      case 'jobs':
        return <JobListings />;
      case 'reports':
        return <UniversityReports />;
      default:
        return <Overview />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          
          <div className="flex flex-1">
            <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
            
            <main className={`flex-1 ml-64 transition-all duration-300 ${showFilters ? 'mr-80' : ''}`}>
              {/* Filter Toggle Button */}
              <div className="fixed top-20 right-6 z-10">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-3 rounded-lg shadow-lg transition-all duration-200 ${
                    showFilters 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Filter className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 min-h-full">
                <React.Suspense fallback={<LoadingSpinner size="lg" message="Loading dashboard..." />}>
                  {renderActiveSection()}
                </React.Suspense>
              </div>
            </main>

            {showFilters && <FilterPanel closePanel={() => setShowFilters(false)} />}
          </div>
          
          <Footer />
        </div>
      </ErrorBoundary>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;