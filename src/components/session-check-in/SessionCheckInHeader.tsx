import React, { useRef, useEffect } from 'react';
import { X, Settings, HelpCircle, Calendar, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type CheckInType = 'event' | 'session' | 'zone';

interface CheckInTypeOption {
  type: CheckInType;
  label: string;
  description: string;
  icon: React.ReactNode;
}

interface SessionCheckInHeaderProps {
  spaceId?: string;
  eventId?: string;
  checkInType: CheckInType;
  showTypeDropdown: boolean;
  setShowTypeDropdown: (show: boolean) => void;
  onTypeChange: (type: CheckInType) => void;
  onSettingsClick: () => void;
}

const checkInTypeOptions: CheckInTypeOption[] = [
  {
    type: 'event',
    label: 'Event Check In',
    description: 'Check in participants to the event',
    icon: <Calendar size={20} />
  },
  {
    type: 'session',
    label: 'Session Check In',
    description: 'Check in participants to individual sessions',
    icon: <Clock size={20} />
  },
  {
    type: 'zone',
    label: 'Zone Check In',
    description: 'Check in participants to individual event zones',
    icon: <MapPin size={20} />
  }
];

export const SessionCheckInHeader: React.FC<SessionCheckInHeaderProps> = ({
  spaceId,
  eventId,
  checkInType,
  showTypeDropdown,
  setShowTypeDropdown,
  onTypeChange,
  onSettingsClick
}) => {
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowTypeDropdown(false);
      }
    };

    if (showTypeDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showTypeDropdown, setShowTypeDropdown]);

  return (
    <div className="bg-[#0a0e4a] text-white px-6 py-4 flex items-center justify-between border-b border-[#1a1e5a]">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-bold">Session Check In</h1>
          <p className="text-sm text-gray-300">Check in participants to individual sessions</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowTypeDropdown(!showTypeDropdown)}
            className="bg-white text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <span>Switch Type</span>
          </button>
          {showTypeDropdown && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
              {checkInTypeOptions.map((option) => (
                <button
                  key={option.type}
                  onClick={() => onTypeChange(option.type)}
                  className={`w-full px-4 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors text-left ${
                    checkInType === option.type ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="mt-0.5 text-gray-700">{option.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{option.label}</span>
                      {checkInType === option.type && (
                        <div className="w-5 h-5 rounded-full bg-[#4757f2] flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-0.5">{option.description}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={onSettingsClick}
          className="flex items-center gap-2 px-4 py-2 border border-white/30 hover:bg-white/10 rounded-lg transition-colors"
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>
        <button className="hover:bg-white/10 p-2 rounded-lg transition-colors">
          <HelpCircle size={20} />
        </button>
        <button
          onClick={() => navigate(`/${spaceId}/event/${eventId}/session-check-in`)}
          className="hover:bg-white/10 p-2 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};
