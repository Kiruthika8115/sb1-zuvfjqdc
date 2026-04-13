import React, { useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  CreditCard,
  Store,
  Palette,
  Mail,
  BarChart3,
  CalendarDays,
  Info,
  Users,
  Calendar,
  MessageSquare,
  Mic,
  Award,
  Megaphone,
  Heart,
  FolderOpen,
  FileText,
  Radio,
  MapPin,
  ChevronDown,
  ChevronRight,
  FileStack,
  DoorOpen
} from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  children?: NavItem[];
}

export const EventLeftSidebar: React.FC = () => {
  const { spaceId, eventId } = useParams<{ spaceId: string; eventId: string }>();
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (label: string) => {
    setExpandedSections(prev =>
      prev.includes(label) ? prev.filter(s => s !== label) : [...prev, label]
    );
  };

  const navItems: NavItem[] = [
    {
      label: 'Dashboard',
      path: `/${spaceId}/event/${eventId}/overview`,
      icon: <LayoutDashboard size={20} />
    },
    {
      label: 'Manage',
      path: `/${spaceId}/event/${eventId}/details`,
      icon: <Settings size={20} />,
      children: [
        {
          label: 'Event Info',
          path: `/${spaceId}/event/${eventId}/details`,
          icon: <Info size={18} />
        },
        {
          label: 'Team',
          path: `/${spaceId}/event/${eventId}/team/members`,
          icon: <Users size={18} />
        },
        {
          label: 'Agenda',
          path: `/${spaceId}/event/${eventId}/agenda/day-id/timeline`,
          icon: <Calendar size={18} />
        },
        {
          label: 'Sessions',
          path: `/${spaceId}/event/${eventId}/sessions`,
          icon: <MessageSquare size={18} />
        },
        {
          label: 'Speakers',
          path: `/${spaceId}/event/${eventId}/speakers`,
          icon: <Mic size={18} />
        },
        {
          label: 'Sponsors',
          path: `/${spaceId}/event/${eventId}/sponsors/setup/sponsors`,
          icon: <Award size={18} />
        },
        {
          label: 'Promote',
          path: `/${spaceId}/event/${eventId}/promote`,
          icon: <Megaphone size={18} />
        },
        {
          label: 'Engagement',
          path: `/${spaceId}/event/${eventId}/engagement`,
          icon: <Heart size={18} />
        },
        {
          label: 'Event Library',
          path: `/${spaceId}/event/${eventId}/event-library`,
          icon: <FolderOpen size={18} />
        },
        {
          label: 'Custom Forms',
          path: `/${spaceId}/event/${eventId}/custom-forms`,
          icon: <FileText size={18} />
        },
        {
          label: 'OnAir',
          path: `/${spaceId}/event/${eventId}/onair`,
          icon: <Radio size={18} />
        },
        {
          label: 'Zones',
          path: `/${spaceId}/event/${eventId}/zones`,
          icon: <MapPin size={18} />
        },
        {
          label: 'Checkpoints',
          path: `/${spaceId}/event/${eventId}/checkpoints`,
          icon: <DoorOpen size={18} />
        }
      ]
    },
    {
      label: 'Registrations',
      path: `/${spaceId}/event/${eventId}/registrations`,
      icon: <CreditCard size={20} />
    },
    {
      label: 'Exhibitors',
      path: `/${spaceId}/event/${eventId}/exhibitors`,
      icon: <Store size={20} />
    },
    {
      label: 'Design',
      path: `/${spaceId}/event/${eventId}/website`,
      icon: <Palette size={20} />
    },
    {
      label: 'Communicate',
      path: `/${spaceId}/event/${eventId}/adv-mails/list`,
      icon: <Mail size={20} />
    },
    {
      label: 'Abstracts',
      path: `/${spaceId}/event/${eventId}/abstracts`,
      icon: <FileStack size={20} />
    },
    {
      label: 'Reports',
      path: `/${spaceId}/event/${eventId}/reports/overview`,
      icon: <BarChart3 size={20} />
    },
    {
      label: 'Event Day',
      path: `/${spaceId}/event/${eventId}/eventday`,
      icon: <CalendarDays size={20} />
    },
    {
      label: 'Settings',
      path: `/${spaceId}/event/${eventId}/event-settings`,
      icon: <Settings size={20} />
    }
  ];

  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (item: NavItem) => {
    if (isActive(item.path)) return true;
    if (item.children) {
      return item.children.some(child => isActive(child.path));
    }
    return false;
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <div key={item.path}>
            {item.children ? (
              <>
                <button
                  onClick={() => toggleSection(item.label.toLowerCase())}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isParentActive(item)
                      ? 'bg-[#4757f2]/10 text-[#4757f2]'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {expandedSections.includes(item.label.toLowerCase()) ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </button>
                {expandedSections.includes(item.label.toLowerCase()) && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm ${
                          isActive(child.path)
                            ? 'bg-[#4757f2]/10 text-[#4757f2]'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {child.icon}
                        <span className="font-medium">{child.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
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
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};
