import React from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, CreditCard, Ticket, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCategoryColorClass, calculateDuration } from '../../utils/sessionCheckInUtils';
import { sessionCheckIns } from '../../data/sessionCheckInData';

interface SessionInfoBarProps {
  spaceId?: string;
  eventId?: string;
  selectedSessionId: string;
  showSessionDropdown: boolean;
  setShowSessionDropdown: (show: boolean) => void;
  onSessionChange: (sessionId: string) => void;
}

export const SessionInfoBar: React.FC<SessionInfoBarProps> = ({
  spaceId,
  eventId,
  selectedSessionId,
  showSessionDropdown,
  setShowSessionDropdown,
  onSessionChange
}) => {
  const navigate = useNavigate();
  const selectedSession = sessionCheckIns.find(s => s.id === selectedSessionId);

  const sessionDetails = {
    title: selectedSession?.title || 'Importance of Science in Modern Medicine',
    track: selectedSession?.category || 'Medicine',
    trackColor: selectedSession?.categoryColor || 'green',
    location: selectedSession?.hall || 'Hall A',
    date: selectedSession?.date || 'Mon Dec 01, 2025',
    startTime: selectedSession?.startTime || '08:00 AM',
    endTime: selectedSession?.endTime || '08:30 AM'
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={() => navigate(`/${spaceId}/event/${eventId}/session-check-in`)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            >
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <h2 className="text-lg font-bold text-gray-900">{sessionDetails.title}</h2>
          </div>
          <div className="ml-11">
            <div className="mb-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColorClass(
                  sessionDetails.trackColor
                )}`}
              >
                {sessionDetails.track}
              </span>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="flex items-center gap-1.5 text-gray-700">
                <Calendar size={14} className="text-gray-500" />
                <span className="text-sm font-medium">{sessionDetails.date}</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center gap-1.5 text-gray-700">
                <Clock size={14} className="text-gray-500" />
                <span className="text-sm">{sessionDetails.startTime} - {sessionDetails.endTime}</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <span className="text-sm text-gray-600">
                {calculateDuration(sessionDetails.startTime, sessionDetails.endTime)}
              </span>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center gap-1.5 text-gray-700">
                <MapPin size={14} className="text-gray-500" />
                <span className="text-sm font-medium">{sessionDetails.location}</span>
              </div>
              {selectedSession && selectedSession.registrationRequired && (
                <>
                  <div className="h-4 w-px bg-gray-300"></div>
                  {selectedSession.registrationPrice === null ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      <CreditCard size={14} className="text-emerald-600" />
                      FREE
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-amber-700">
                      <CreditCard size={14} className="text-amber-600" />
                      ${selectedSession.registrationPrice}
                    </span>
                  )}
                </>
              )}
              {selectedSession && !selectedSession.availableForAll && selectedSession.allowedTicketClasses && (
                <>
                  <div className="h-4 w-px bg-gray-300"></div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-blue-700">
                    <Ticket size={14} className="text-blue-600" />
                    {selectedSession.allowedTicketClasses.join(', ')}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowSessionDropdown(!showSessionDropdown)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-semibold shadow-sm"
          >
            <span>Change Session</span>
            <ChevronDown size={18} />
          </button>
          {showSessionDropdown && (
            <div className="absolute top-full right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 max-h-96 overflow-y-auto">
              {sessionCheckIns.map((session) => (
                <button
                  key={session.id}
                  onClick={() => {
                    onSessionChange(session.id);
                    setShowSessionDropdown(false);
                    navigate(`/${spaceId}/event/${eventId}/session-check-in/${session.id}/manage`);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                    selectedSessionId === session.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="font-medium text-gray-900 text-sm mb-1">{session.title}</div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                    <span>{session.date}</span>
                    <span>•</span>
                    <span>{session.startTime} - {session.endTime}</span>
                    <span>•</span>
                    <span>{session.hall}</span>
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {session.registrationRequired && (
                      <>
                        {session.registrationPrice === null ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                            <CreditCard size={12} className="text-emerald-600" />
                            FREE
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                            <CreditCard size={12} className="text-amber-600" />
                            ${session.registrationPrice}
                          </span>
                        )}
                      </>
                    )}
                    {!session.availableForAll && session.allowedTicketClasses && (
                      <>
                        {session.registrationRequired && <span className="text-gray-400">•</span>}
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700">
                          <Ticket size={12} className="text-blue-600" />
                          {session.allowedTicketClasses.join(', ')}
                        </span>
                      </>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
