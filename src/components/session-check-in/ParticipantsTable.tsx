import React from 'react';
import { Search, Filter, ArrowUpDown, Columns, Users, ChevronDown, ShieldAlert, AlertCircle, UserPlus } from 'lucide-react';
import { Participant } from '../../data/participantsData';
import { getInitials, getAvatarColor } from '../../utils/sessionCheckInUtils';
import { ParticipantActionMenu } from '../ParticipantActionMenu';

type StatType = 'all' | 'registered' | 'checked-in' | 'yet-to-check-in' | 'checked-out' | 'yet-to-register';

interface ParticipantsTableProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredParticipants: Participant[];
  selectedStat: StatType;
  showRestrictedTicketHolders: boolean;
  setShowRestrictedTicketHolders: (show: boolean) => void;
  selectedSession: any;
  checkOutEnabled: boolean;
  allowMultipleEntry: boolean;
  getParticipantCheckInStatus: (participant: Participant) => 'yet-to-register' | 'yet-to-check-in' | 'checked-in' | 'checked-out';
  hasRestrictedTicketClass: (participant: Participant) => boolean;
  onParticipantAction: (participantId: string, action: string) => void;
  onParticipantSelect: (participant: Participant) => void;
  onRegisterNewAttendee?: () => void;
  onCheckInNewAttendee?: () => void;
}

export const ParticipantsTable: React.FC<ParticipantsTableProps> = ({
  searchQuery,
  setSearchQuery,
  filteredParticipants,
  selectedStat,
  showRestrictedTicketHolders,
  setShowRestrictedTicketHolders,
  selectedSession,
  checkOutEnabled,
  allowMultipleEntry,
  getParticipantCheckInStatus,
  hasRestrictedTicketClass,
  onParticipantAction,
  onParticipantSelect,
  onRegisterNewAttendee,
  onCheckInNewAttendee
}) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name, email address, order ID, ticket ID, phone number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent text-sm"
            />
          </div>
          {selectedSession?.registrationRequired && onRegisterNewAttendee && (
            <button
              onClick={onRegisterNewAttendee}
              className="flex items-center gap-2 px-4 py-2 bg-[#4757f2] text-white rounded-lg hover:bg-[#3646d9] transition-colors text-sm font-medium whitespace-nowrap"
            >
              <UserPlus size={18} />
              <span>Register &amp; Check In New Attendee</span>
            </button>
          )}
          {!selectedSession?.registrationRequired && onCheckInNewAttendee && (
            <button
              onClick={onCheckInNewAttendee}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium whitespace-nowrap"
            >
              <UserPlus size={18} />
              <span>Check In New Attendee</span>
            </button>
          )}
          {selectedSession && !selectedSession.availableForAll && selectedSession.allowedTicketClasses && (() => {
            const isFreeSession = selectedSession.registrationPrice === null;
            const isPaidSession = selectedSession.registrationPrice !== null && selectedSession.registrationPrice > 0;
            const shouldShowForFree = isFreeSession && selectedStat === 'yet-to-check-in';
            const shouldShowForPaid = isPaidSession && selectedStat === 'yet-to-register';

            return (shouldShowForFree || shouldShowForPaid) && (
              <label className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900 font-medium cursor-pointer hover:bg-amber-100 transition-colors">
                <input
                  type="checkbox"
                  checked={showRestrictedTicketHolders}
                  onChange={(e) => setShowRestrictedTicketHolders(e.target.checked)}
                  className="w-4 h-4 text-[#4757f2] border-amber-300 rounded focus:ring-[#4757f2] cursor-pointer"
                />
                <ShieldAlert size={16} className="text-amber-600" />
                <span>Show Restricted Ticket Holders</span>
              </label>
            );
          })()}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Filter size={18} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowUpDown size={18} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Columns size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr className="border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                <div className="flex items-center gap-1">
                  <span>Attendees</span>
                  <ChevronDown size={14} />
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Order Details
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Check-in Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Check-out Time
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {filteredParticipants.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                      <Users size={32} className="text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900 mb-1">No participants found</h3>
                      <p className="text-sm text-gray-600">
                        {searchQuery ? 'Try adjusting your search criteria' : 'No participants match the selected status'}
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredParticipants.map((participant) => (
                <tr key={participant.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full ${getAvatarColor(participant.name)} flex items-center justify-center text-white text-sm font-medium flex-shrink-0`}>
                        {getInitials(participant.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-gray-900 text-sm">{participant.name}</div>
                        <div className="text-sm text-gray-600 truncate">{participant.email}</div>
                        <div className="flex items-center gap-2 mt-2">
                          {participant.status === 'event-in' && (
                            <span className="inline-flex items-center gap-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-xs text-green-700 font-medium">Event In</span>
                            </span>
                          )}
                          {(() => {
                            const hasTicketPending = participant.paymentStatus === 'pending' && participant.ticketPendingAmount && participant.ticketPendingAmount > 0;
                            const hasSessionPending = participant.status && selectedSession?.registrationRequired && selectedSession?.registrationPrice && selectedSession.registrationPrice > 0 && participant.paymentStatus === 'pending';

                            if (!hasTicketPending && !hasSessionPending) return null;

                            let label = 'Payment Pending';
                            if (hasTicketPending && hasSessionPending) {
                              label = 'Payments Pending (2)';
                            } else if (hasTicketPending) {
                              label = 'Event Payment Pending';
                            } else if (hasSessionPending) {
                              label = 'Session Payment Pending';
                            }

                            return (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onParticipantSelect(participant);
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700 font-medium whitespace-nowrap hover:bg-amber-100 hover:border-amber-300 transition-colors cursor-pointer"
                              >
                                <AlertCircle size={12} />
                                {label}
                              </button>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{participant.orderNumber}</div>
                    <div className="text-sm text-gray-600">{participant.ticketOrderNumber}</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="text-sm text-gray-900">{participant.ticketClass}</div>
                      {hasRestrictedTicketClass(participant) && (
                        <div className="relative group">
                          <ShieldAlert size={14} className="text-amber-600" />
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                            Restricted ticket class
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{participant.checkInTime || '-'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{participant.checkOutTime || '-'}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {(() => {
                      const status = getParticipantCheckInStatus(participant);
                      const isCheckedOut = status === 'checked-out';
                      const shouldDisableCheckIn = isCheckedOut && checkOutEnabled && !allowMultipleEntry;

                      return (
                        <ParticipantActionMenu
                          participantId={participant.id}
                          participantStatus={status}
                          registrationRequired={selectedSession?.registrationRequired || false}
                          checkOutEnabled={checkOutEnabled}
                          onAction={(action) => onParticipantAction(participant.id, action)}
                          primaryActionDisabled={shouldDisableCheckIn}
                          disabledTooltip={shouldDisableCheckIn ? "Re-entry not allowed after checkout" : ''}
                        />
                      );
                    })()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
