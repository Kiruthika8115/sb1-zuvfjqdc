import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Settings, ChevronDown } from 'lucide-react';
import { Dropdown, DropdownItem } from '../ui';
import { spaces } from '../../data/mockData';

export const MainNavigation: React.FC = () => {
  const { spaceId } = useParams<{ spaceId: string }>();
  const currentSpace = spaces.find(s => s.id === spaceId) || spaces[0];

  return (
    <nav className="bg-white border-b border-gray-200 h-16 flex items-center px-6 justify-between">
      <div className="flex items-center gap-6">
        <Link to={`/${currentSpace.id}/events`} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">EM</span>
          </div>
          <span className="font-semibold text-gray-900 text-lg">EventMaster</span>
        </Link>
        <Link
          to={`/${currentSpace.id}/events`}
          className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
        >
          Home
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/settings"
          className="text-gray-600 hover:text-gray-900 flex items-center gap-2 transition-colors"
        >
          <Settings size={18} />
          <span className="font-medium">Portal Settings</span>
        </Link>

        <Dropdown
          trigger={
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-900">{currentSpace.name}</span>
              <ChevronDown size={16} className="text-gray-600" />
            </button>
          }
        >
          {spaces.map((space) => (
            <DropdownItem key={space.id} onClick={() => window.location.href = `/${space.id}/events`}>
              {space.name}
            </DropdownItem>
          ))}
        </Dropdown>
      </div>
    </nav>
  );
};
