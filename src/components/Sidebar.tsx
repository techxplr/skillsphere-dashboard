import React from 'react';
import { 
  Home, 
  Map, 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  FileText,
  Briefcase,
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'map', label: 'Geographic Intelligence', icon: Map },
    { id: 'industries', label: 'Industry Insights', icon: BarChart3 },
    { id: 'skills', label: 'Skills Intelligence', icon: TrendingUp },
    { id: 'salary', label: 'Salary Analytics', icon: DollarSign },
    { id: 'jobs', label: 'Job Opportunities', icon: Briefcase },
    { id: 'reports', label: 'University Reports', icon: FileText }
  ];

  return (
    <div className="bg-white shadow-sm border-r border-gray-200 h-screen w-64 fixed left-0 top-16 overflow-y-auto">
      <div className="p-6">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`mr-3 h-5 w-5 ${
                  activeSection === item.id ? 'text-blue-600' : 'text-gray-400'
                }`} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;