import React, { useState, useEffect, useRef } from 'react';
import { Settings, HelpCircle, X, Search, Filter, ArrowUpDown, LayoutGrid, Calendar, Clock, MapPin, CreditCard, Ticket, Power } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card } from '../../components/ui';
import { sessionCheckIns } from '../../data/sessionCheckInData';
import { SessionCheckInSettingsSlidePane } from '../../components/SessionCheckInSettingsSlidePane';
import { supabase } from '../../lib/supabase';

type CheckInType = 'event' | 'session' | 'zone';

export const SessionCheckInScreen: React.FC = () => {
  const navigate = useNavigate();
  const { spaceId, eventId } = useParams<{ spaceId: string; eventId: string }>();
  const [checkInType, setCheckInType] = useState<CheckInType>('session');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('Mon Dec 01, 2025');
  const [statusFilter, setStatusFilter] = useState('Upcoming');
  const [showSettingsPane, setShowSettingsPane] = useState(false);
  const [isCheckInEnabled, setIsCheckInEnabled] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadSettings();
  }, [eventId]);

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
  }, [showTypeDropdown]);

  const loadSettings = async () => {
    if (!eventId) return;

    try {
      const { data, error } = await supabase
        .from('session_checkin_settings')
        .select('enable_check_in')
        .eq('event_id', eventId)
        .maybeSingle();

      if (error) throw error;

      setIsCheckInEnabled(data?.enable_check_in ?? false);
    } catch (error) {
      console.error('Error loading settings:', error);
      setIsCheckInEnabled(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseSettings = () => {
    setShowSettingsPane(false);
    loadSettings();
  };

  const getCategoryColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      green: 'bg-green-100 text-green-700 border-green-200',
      red: 'bg-red-100 text-red-700 border-red-200',
      purple: 'bg-purple-100 text-purple-700 border-purple-200',
      blue: 'bg-blue-100 text-blue-700 border-blue-200'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const getProgressColor = (checkedIn: number, capacity: number) => {
    const percentage = (checkedIn / capacity) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const filteredSessions = sessionCheckIns.filter(session =>
    session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    session.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const checkInTypeOptions = [
    {
      type: 'event' as CheckInType,
      label: 'Event Check In',
      description: 'Check in participants to the event',
      icon: <Calendar size={20} />
    },
    {
      type: 'session' as CheckInType,
      label: 'Session Check In',
      description: 'Check in participants to individual sessions',
      icon: <Clock size={20} />
    },
    {
      type: 'zone' as CheckInType,
      label: 'Zone Check In',
      description: 'Check in participants to individual event zones',
      icon: <MapPin size={20} />
    }
  ];

  const handleTypeChange = (type: CheckInType) => {
    setCheckInType(type);
    setShowTypeDropdown(false);
  };

  return (
    <div className="h-screen flex flex-col bg-[#0a0e4a]">
      {/* Header */}
      <div className="bg-[#0a0e4a] text-white px-6 py-4 flex items-center justify-between border-b border-gray-700">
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
                    onClick={() => handleTypeChange(option.type)}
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
          <Button
            variant="secondary"
            onClick={() => setShowSettingsPane(true)}
            className="bg-transparent border border-white/30 text-white hover:bg-white/10 px-4 py-2 rounded-lg font-medium flex items-center gap-2"
          >
            <Settings size={18} />
            <span>Settings</span>
          </Button>
          <button className="hover:bg-white/10 p-2 rounded-lg transition-colors">
            <HelpCircle size={20} />
          </button>
          <button
            onClick={() => navigate(`/${spaceId}/event/${eventId}/eventday`)}
            className="hover:bg-white/10 p-2 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-600">Loading...</div>
          </div>
        ) : !isCheckInEnabled ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md px-6">
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
                  <Power size={40} className="text-gray-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Session Check In is Disabled
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Session check-in is currently turned off. Enable it in settings to start tracking participant attendance for individual sessions.
              </p>
              <Button
                onClick={() => setShowSettingsPane(true)}
                className="bg-[#4757f2] text-white hover:bg-[#3646d9] px-6 py-2.5 rounded-lg font-medium inline-flex items-center gap-2"
              >
                <Settings size={18} />
                <span>Open Settings</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            {/* Filters */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search sessions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent"
                />
              </div>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4757f2] bg-white"
              >
                <option>Mon Dec 01, 2025</option>
                <option>Tue Dec 02, 2025</option>
                <option>Wed Dec 03, 2025</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4757f2] bg-white"
              >
                <option>Upcoming</option>
                <option>Ongoing</option>
                <option>Completed</option>
              </select>
              <button className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter size={20} className="text-gray-600" />
              </button>
              <button className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <ArrowUpDown size={20} className="text-gray-600" />
              </button>
              <button className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <LayoutGrid size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Sessions Header */}
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Sessions</h2>
            </div>

            {/* Sessions List */}
            <div className="space-y-4">
              {filteredSessions.map((session) => (
                <Card key={session.id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    {/* Session Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-3">{session.title}</h3>
                          <div className="mb-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColorClass(
                                session.categoryColor
                              )}`}
                            >
                              {session.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            {session.registrationRequired && (
                              <>
                                {session.registrationPrice === null ? (
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                    <CreditCard size={14} className="text-emerald-600" />
                                    FREE
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-amber-700">
                                    <CreditCard size={14} className="text-amber-600" />
                                    ${session.registrationPrice}
                                  </span>
                                )}
                              </>
                            )}
                            {!session.availableForAll && session.allowedTicketClasses && (
                              <>
                                {session.registrationRequired && <div className="h-4 w-px bg-gray-300"></div>}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-blue-700">
                                  <Ticket size={14} className="text-blue-600" />
                                  {session.allowedTicketClasses.join(', ')}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Date and Time */}
                    <div className="flex items-center gap-6 px-6">
                      <div className="text-center min-w-[160px]">
                        <div className="flex items-center gap-2 text-gray-700 mb-1">
                          <Calendar size={16} className="text-gray-500" />
                          <span className="text-sm font-medium">{session.date},</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <Clock size={16} className="text-gray-500" />
                          <span className="text-sm">
                            {session.startTime} - {session.endTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Hall */}
                    <div className="flex items-center gap-6 px-6">
                      <div className="text-center min-w-[100px]">
                        <div className="flex items-center gap-2 text-gray-700">
                          <MapPin size={16} className="text-gray-500" />
                          <span className="text-sm font-medium">{session.hall}</span>
                        </div>
                      </div>
                    </div>

                    {/* Count Display */}
                    <div className="flex items-center gap-6 px-6">
                      <div className="text-center min-w-[80px]">
                        <span className={`text-lg font-bold ${getProgressColor(session.attended, session.registrationRequired ? (session.registered || 0) : (session.attended + (session.yetToCheckIn || 0)))}`}>
                          {session.attended} / {session.registrationRequired ? session.registered : session.attended + (session.yetToCheckIn || 0)}
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div>
                      <Button
                        onClick={() => navigate(`/${spaceId}/event/${eventId}/session-check-in/${session.id}/manage`)}
                        className="bg-[#4757f2] text-white hover:bg-[#3646d9] px-6 py-2 rounded-lg font-medium flex items-center gap-2"
                      >
                        <span>Manage Check In</span>
                        <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                          <span className="text-white text-xs">→</span>
                        </div>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {showSettingsPane && eventId && (
        <SessionCheckInSettingsSlidePane
          eventId={eventId}
          onClose={handleCloseSettings}
        />
      )}
    </div>
  );
};
