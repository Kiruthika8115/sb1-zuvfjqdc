import React from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { Calendar, Users, Settings } from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export const LeftSidebar: React.FC = () => {
  const { spaceId } = useParams<{ spaceId: string }>();
  const location = useLocation();

  const navItems: NavItem[] = [
    {
      label: 'Events',
      path: `/${spaceId}/events`,
      icon: <Calendar size={20} />
    },
    {
      label: 'Attendee Profiles',
      path: `/${spaceId}/attendee-profile-management/dashboard`,
      icon: <Users size={20} />
    },
    {
      label: 'Space Settings',
      path: `/${spaceId}/settings`,
      icon: <Settings size={20} />
    }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'bg-[#4757f2]/10 text-[#4757f2]'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};
