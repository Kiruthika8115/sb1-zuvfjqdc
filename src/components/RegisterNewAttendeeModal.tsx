import React, { useState, useMemo } from 'react';
import { X, Search, ShieldAlert, Users } from 'lucide-react';
import { Participant } from '../data/participantsData';
import { getInitials, getAvatarColor } from '../utils/sessionCheckInUtils';

interface RegisterNewAttendeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  participants: Participant[];
  selectedSession: any;
  onParticipantSelect: (participant: Participant) => void;
  hasRestrictedTicketClass: (participant: Participant) => boolean;
}

export const RegisterNewAttendeeModal: React.FC<RegisterNewAttendeeModalProps> = ({
  isOpen,
  onClose,
  participants,
  selectedSession,
  onParticipantSelect,
  hasRestrictedTicketClass
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showRestrictedTicketHolders, setShowRestrictedTicketHolders] = useState(false);

  const yetToRegisterParticipants = useMemo(() => {
    let filteredList = participants.filter(p => !p.status);

    if (selectedSession && !selectedSession.availableForAll && selectedSession.allowedTicketClasses) {
      if (!showRestrictedTicketHolders) {
        filteredList = filteredList.filter(p =>
          selectedSession.allowedTicketClasses?.includes(p.ticketClass)
        );
      }
    }

    return filteredList;
  }, [participants, selectedSession, showRestrictedTicketHolders]);

  const searchedParticipants = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    return yetToRegisterParticipants.filter(participant =>
      participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      participant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      participant.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      participant.ticketOrderNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [yetToRegisterParticipants, searchQuery]);

  const handleParticipantClick = (participant: Participant) => {
    onParticipantSelect(participant);
  };

  if (!isOpen) return null;

  const shouldShowRestrictedOption = selectedSession && !selectedSession.availableForAll && selectedSession.allowedTicketClasses;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-900">Register &amp; Check In New Attendee</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 flex-1 flex flex-col overflow-hidden">
          <div className="flex-shrink-0 mb-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by name, email address, order ID, ticket ID, phone number"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent text-sm"
                  autoFocus
                />
              </div>
              {shouldShowRestrictedOption && (
                <label className="flex items-center gap-2 px-3 py-2.5 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900 font-medium cursor-pointer hover:bg-amber-100 transition-colors">
                  <input
                    type="checkbox"
                    checked={showRestrictedTicketHolders}
                    onChange={(e) => setShowRestrictedTicketHolders(e.target.checked)}
                    className="w-4 h-4 text-[#4757f2] border-amber-300 rounded focus:ring-[#4757f2] cursor-pointer"
                  />
                  <ShieldAlert size={16} className="text-amber-600" />
                  <span>Show Restricted Ticket Holders</span>
                </label>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            {!searchQuery.trim() ? (
              <div className="flex flex-col items-center justify-center h-full py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">Search for attendees</h3>
                <p className="text-sm text-gray-600 text-center max-w-md">
                  Start typing to search for attendees who are yet to register for this session
                </p>
              </div>
            ) : searchedParticipants.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Users size={32} className="text-gray-400" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">No attendees found</h3>
                <p className="text-sm text-gray-600 text-center max-w-md">
                  No attendees match your search criteria. Try adjusting your search terms.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {searchedParticipants.map((participant) => (
                  <div
                    key={participant.id}
                    className="w-full p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full ${getAvatarColor(participant.name)} flex items-center justify-center text-white text-sm font-medium flex-shrink-0`}>
                        {getInitials(participant.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm mb-1">{participant.name}</div>
                        <div className="text-sm text-gray-600 truncate mb-2">{participant.email}</div>
                        <div className="flex items-center gap-3 text-xs text-gray-600">
                          <span>Order: {participant.orderNumber}</span>
                          <span className="text-gray-400">•</span>
                          <span>Ticket: {participant.ticketOrderNumber}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm text-gray-900">{participant.ticketClass}</span>
                          {hasRestrictedTicketClass(participant) && (
                            <div className="relative group">
                              <ShieldAlert size={14} className="text-amber-600" />
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                                Restricted ticket class
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleParticipantClick(participant)}
                        className="px-4 py-2 bg-[#4757f2] text-white rounded-lg hover:bg-[#3646d9] transition-colors text-sm font-medium flex-shrink-0"
                      >
                        Register &amp; Check In
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
