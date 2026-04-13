import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, HelpCircle, RefreshCw, ChevronDown } from 'lucide-react';
import { Button, Dropdown, DropdownItem } from '../ui';
import { events } from '../../data/mockData';

export const EventNavigation: React.FC = () => {
  const { spaceId, eventId } = useParams<{ spaceId: string; eventId: string }>();
  const event = events.find(e => e.id === eventId);

  if (!event) return null;

  const statusColors: Record<string, string> = {
    live: 'bg-green-100 text-green-700',
    running: 'bg-blue-100 text-blue-700',
    draft: 'bg-gray-100 text-gray-700',
    past: 'bg-gray-100 text-gray-500',
    cancelled: 'bg-red-100 text-red-700',
    trash: 'bg-gray-100 text-gray-400'
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <nav className="bg-white border-b border-gray-200 h-16 flex items-center px-6 justify-between">
      <div className="flex items-center gap-6">
        <Link to={`/${spaceId}/events`} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[#4757f2] to-[#3646e0] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">EM</span>
          </div>
        </Link>

        <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-semibold text-gray-900">{event.name}</h1>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColors[event.status]}`}>
                {event.status}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <span>{formatDate(event.startDate)}</span>
              <Dropdown
                trigger={
                  <button className="flex items-center gap-1 hover:text-gray-900">
                    <span>English</span>
                    <ChevronDown size={12} />
                  </button>
                }
                align="left"
              >
                <DropdownItem>English</DropdownItem>
                <DropdownItem>Spanish</DropdownItem>
                <DropdownItem>French</DropdownItem>
              </Dropdown>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link to={`/${spaceId}/event/${eventId}/design`}>
          <Button variant="ghost" size="sm">
            Edit Website
          </Button>
        </Link>

        <a href={`/website/${event.name.toLowerCase().replace(/\s+/g, '-')}`} target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" size="sm" className="gap-2">
            <span>View Website</span>
            <ExternalLink size={14} />
          </Button>
        </a>

        <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
          <HelpCircle size={20} />
        </button>

        <Button variant="primary" size="sm" className="gap-2">
          <RefreshCw size={14} />
          <span>Republish</span>
        </Button>

        <Dropdown
          trigger={
            <button className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4757f2] to-[#3646e0] flex items-center justify-center text-white font-medium text-sm">
              JD
            </button>
          }
        >
          <DropdownItem>Profile Settings</DropdownItem>
          <DropdownItem>Account</DropdownItem>
          <DropdownItem danger>Sign Out</DropdownItem>
        </Dropdown>
      </div>
    </nav>
  );
};
