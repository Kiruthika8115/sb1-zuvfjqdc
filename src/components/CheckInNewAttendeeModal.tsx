import React, { useState, useMemo } from 'react';
import { X, Search, ShieldAlert, AlertCircle } from 'lucide-react';
import { Participant } from '../data/participantsData';
import { getInitials, getAvatarColor } from '../utils/sessionCheckInUtils';

interface CheckInNewAttendeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  participants: Participant[];
  isRestrictedSession: boolean;
  onParticipantAction: (participantId: string, action: string) => void;
  hasRestrictedTicketClass: (participant: Participant) => boolean;
  getParticipantCheckInStatus: (participant: Participant) => 'yet-to-register' | 'yet-to-check-in' | 'checked-in' | 'checked-out';
  sessionPrice?: number | null;
  registrationRequired?: boolean;
}

export const CheckInNewAttendeeModal: React.FC<CheckInNewAttendeeModalProps> = ({
  isOpen,
  onClose,
  participants,
  isRestrictedSession,
  onParticipantAction,
  hasRestrictedTicketClass,
  getParticipantCheckInStatus,
  sessionPrice,
  registrationRequired = true
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showRestrictedTicketHolders, setShowRestrictedTicketHolders] = useState(false);

  const filteredParticipants = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    const query = searchQuery.toLowerCase();
    let results = participants.filter(participant => {
      const status = getParticipantCheckInStatus(participant);
      if (status !== 'yet-to-check-in') return false;

      const matchesSearch =
        participant.name.toLowerCase().includes(query) ||
        participant.email.toLowerCase().includes(query) ||
        participant.orderNumber.toLowerCase().includes(query) ||
        participant.ticketOrderNumber.toLowerCase().includes(query) ||
        (participant.phone && participant.phone.toLowerCase().includes(query));

      return matchesSearch;
    });

    if (!showRestrictedTicketHolders) {
      results = results.filter(p => !hasRestrictedTicketClass(p));
    }

    return results;
  }, [searchQuery, participants, showRestrictedTicketHolders, hasRestrictedTicketClass, getParticipantCheckInStatus]);

  const handleSelect = (participant: Participant) => {
    onParticipantAction(participant.id, 'check-in');
  };

  const handleClose = () => {
    setSearchQuery('');
    setShowRestrictedTicketHolders(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Check In New Attendee</h2>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by name, email address, order ID, ticket ID, phone number"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent text-sm"
                autoFocus
              />
            </div>
            {isRestrictedSession && (
              <label className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900 font-medium cursor-pointer hover:bg-amber-100 transition-colors whitespace-nowrap">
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

        <div className="flex-1 overflow-y-auto">
          {!searchQuery.trim() ? (
            <div className="flex items-center justify-center h-full py-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">Search for an Attendee</h3>
                <p className="text-sm text-gray-600">
                  Enter a name, email, order ID, or phone number to find attendees
                </p>
              </div>
            </div>
          ) : filteredParticipants.length === 0 ? (
            <div className="flex items-center justify-center h-full py-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">No attendees found</h3>
                <p className="text-sm text-gray-600">
                  Try adjusting your search criteria
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredParticipants.map((participant) => {
                const hasTicketPending = participant.paymentStatus === 'pending' && participant.ticketPendingAmount && participant.ticketPendingAmount > 0;

                return (
                  <div
                    key={participant.id}
                    className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-full ${getAvatarColor(participant.name)} flex items-center justify-center text-white text-sm font-medium flex-shrink-0`}>
                        {getInitials(participant.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-gray-900 text-sm">{participant.name}</div>
                        <div className="text-sm text-gray-600 truncate">{participant.email}</div>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {participant.status === 'event-in' && (
                            <span className="inline-flex items-center gap-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-xs text-green-700 font-medium">Event In</span>
                            </span>
                          )}
                          {hasTicketPending && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700 font-medium whitespace-nowrap">
                              <AlertCircle size={12} />
                              Event Payment Pending
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-900 mt-2">
                          {participant.orderNumber} • {participant.ticketOrderNumber}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <div className="text-sm text-gray-600">{participant.ticketClass}</div>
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
                    </div>
                    <button
                      onClick={() => handleSelect(participant)}
                      className="px-4 py-2 bg-[#4757f2] text-white rounded-lg hover:bg-[#3646d9] transition-colors text-sm font-medium whitespace-nowrap flex-shrink-0"
                    >
                      {registrationRequired ? 'Select' : 'Check In'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
