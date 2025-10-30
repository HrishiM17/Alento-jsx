import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PenTool, Lightbulb, Calendar, FileText, BarChart3, Settings, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', exact: true },
    { 
      path: '/dashboard/create', 
      icon: PenTool, 
      label: 'Create Content',
      hasDropdown: true
    },
    { path: '/dashboard/suggested', icon: Lightbulb, label: 'Suggested Post' },
    { path: '/dashboard/journal', icon: Calendar, label: 'My Weekly Journal' },
    { path: '/dashboard/drafts', icon: FileText, label: 'My Drafts' },
    { path: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings' },
    { path: '/dashboard/support', icon: HelpCircle, label: 'Support' }
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-6">
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
            {item.hasDropdown && (
              <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;