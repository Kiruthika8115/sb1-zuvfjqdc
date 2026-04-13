import React, { useState, useEffect } from 'react';
import { X, LogIn, LogOut, RotateCcw, AlertTriangle, ChevronRight } from 'lucide-react';
import { ParticipantActionMenu } from './ParticipantActionMenu';
import { supabase } from '../lib/supabase';

interface CheckInActivity {
  id: string;
  activity_type: 'check-in' | 'check-out' | 'undo-check-in';
  timestamp: string;
}

interface AttendeeProfileSlidePaneProps {
  participant: {
    id: string;
    name: string;
    email: string;
    orderNumber: string;
    ticketOrderNumber: string;
    ticketClass: string;
    status?: 'checked-in' | 'paid' | 'event-in';
    paymentStatus?: 'paid' | 'pending';
    checkInTime?: string;
    checkOutTime?: string;
  };
  registrationRequired: boolean;
  checkOutEnabled: boolean;
  allowMultipleEntry: boolean;
  eventId: string;
  sessionId: string;
  onClose: () => void;
  onAction: (action: string) => void;
  pendingAmount?: string;
  ticketPendingAmount?: number;
  sessionPrice?: number;
}

type TabType = 'attendee-info' | 'check-in-activity';

export const AttendeeProfileSlidePane: React.FC<AttendeeProfileSlidePaneProps> = ({
  participant,
  registrationRequired,
  checkOutEnabled,
  allowMultipleEntry,
  eventId,
  sessionId,
  onClose,
  onAction,
  pendingAmount,
  ticketPendingAmount,
  sessionPrice
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('attendee-info');
  const [activities, setActivities] = useState<CheckInActivity[]>([]);
  const [isLoadingActivities, setIsLoadingActivities] = useState(true);
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    if (activeTab === 'check-in-activity') {
      loadActivities();
    }
  }, [activeTab, participant.id, participant.checkInTime, participant.checkOutTime]);

  const loadActivities = async () => {
    setIsLoadingActivities(true);
    try {
      const { data, error } = await supabase
        .from('session_checkin_activity')
        .select('id, activity_type, timestamp')
        .eq('event_id', eventId)
        .eq('session_id', sessionId)
        .eq('participant_id', participant.id)
        .order('timestamp', { ascending: false });

      if (error) throw error;

      if (data) {
        setActivities(data);
      }
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      setIsLoadingActivities(false);
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-orange-500',
      'bg-pink-500',
      'bg-cyan-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const getParticipantCheckInStatus = (): 'yet-to-register' | 'yet-to-check-in' | 'checked-in' | 'checked-out' => {
    if (registrationRequired) {
      const isUnregistered = !participant.status;
      if (isUnregistered) {
        return 'yet-to-register';
      }
    }

    if (participant.checkOutTime) {
      return 'checked-out';
    }
    if (participant.checkInTime) {
      return 'checked-in';
    }
    return 'yet-to-check-in';
  };

  const getStatusBadge = () => {
    const status = getParticipantCheckInStatus();
    const statusConfig = {
      'yet-to-register': { label: 'Yet to Register', color: 'bg-gray-100 text-gray-700', dotColor: 'bg-gray-500' },
      'yet-to-check-in': { label: 'Yet to Check In', color: 'bg-amber-100 text-amber-700', dotColor: 'bg-amber-500' },
      'checked-in': { label: 'Checked In', color: 'bg-emerald-100 text-emerald-700', dotColor: 'bg-emerald-500' },
      'checked-out': { label: 'Checked Out', color: 'bg-red-100 text-red-700', dotColor: 'bg-red-500' }
    };

    const config = statusConfig[status];
    return (
      <div className="inline-flex items-center gap-1.5">
        <div className={`w-2 h-2 rounded-full ${config.dotColor}`}></div>
        <span className="text-sm font-medium">{config.label}</span>
      </div>
    );
  };

  const hasBreakdown = ticketPendingAmount && ticketPendingAmount > 0 && sessionPrice && sessionPrice > 0;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>
      <div className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 flex flex-col">
        <div className="flex-shrink-0 px-8 py-6 border-b border-gray-200">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Attendee Profile</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 rounded-full ${getAvatarColor(participant.name)} flex items-center justify-center text-white text-xl font-semibold flex-shrink-0`}>
                {getInitials(participant.name)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{participant.name}</h3>
                <div className="text-sm text-gray-600 mb-2">{participant.email}</div>
                <div className="flex items-center gap-2 flex-wrap">
                  {getStatusBadge()}
                  {participant.status === 'event-in' && (
                    <span className="inline-flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-green-700 font-medium">Event In</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div>
              {(() => {
                const status = getParticipantCheckInStatus();
                const isCheckedOut = status === 'checked-out';
                const shouldDisableCheckIn = isCheckedOut && checkOutEnabled && !allowMultipleEntry;

                return (
                  <ParticipantActionMenu
                    participantId={participant.id}
                    participantStatus={status}
                    registrationRequired={registrationRequired}
                    checkOutEnabled={checkOutEnabled}
                    onAction={onAction}
                    primaryActionDisabled={shouldDisableCheckIn}
                    disabledTooltip={shouldDisableCheckIn ? "Re-entry not allowed after checkout" : ''}
                  />
                );
              })()}
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 px-8 border-b border-gray-200">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('attendee-info')}
              className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                activeTab === 'attendee-info'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Attendee Info
              {activeTab === 'attendee-info' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('check-in-activity')}
              className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                activeTab === 'check-in-activity'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Check-in Activity
              {activeTab === 'check-in-activity' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          {activeTab === 'attendee-info' && (
            <div className="space-y-6">
              {participant.paymentStatus === 'pending' && pendingAmount && (
                <div className="bg-red-50 border border-red-200 rounded-lg overflow-hidden">
                  <div className="p-3 flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <AlertTriangle className="text-red-600" size={20} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Payment Pending</p>
                      <p className="text-xs text-gray-600">Total amount to be paid</p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-xl font-bold text-red-600">{pendingAmount}</p>
                    </div>
                  </div>
                  {hasBreakdown && (
                    <>
                      <div className="border-t border-red-200"></div>
                      <button
                        onClick={() => setShowBreakdown(!showBreakdown)}
                        className="w-full px-3 py-2 flex items-center justify-between hover:bg-red-100 transition-colors"
                      >
                        <span className="text-sm font-medium text-gray-700">View Breakdown</span>
                        <ChevronRight
                          size={16}
                          className={`text-gray-600 transition-transform ${showBreakdown ? 'rotate-90' : ''}`}
                        />
                      </button>
                      {showBreakdown && (
                        <>
                          <div className="border-t border-red-200"></div>
                          <div className="px-3 py-3 space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-700">Ticket Payment</span>
                              <span className="font-medium text-gray-900">AED {ticketPendingAmount?.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-700">Session Payment</span>
                              <span className="font-medium text-gray-900">AED {sessionPrice?.toFixed(2)}</span>
                            </div>
                            <div className="pt-2 border-t border-red-300">
                              <div className="flex items-center justify-between text-sm font-semibold">
                                <span className="text-gray-900">Total Outstanding</span>
                                <span className="text-red-600">{pendingAmount}</span>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-base font-bold text-gray-900">Ticket Details</h4>
                </div>
                <div className="bg-gray-50 rounded-lg border border-gray-200">
                  <div className="grid grid-cols-2 divide-x divide-gray-200">
                    <div className="px-4 py-3">
                      <div className="text-xs font-medium text-gray-500 mb-1">Order ID</div>
                      <div className="text-sm text-gray-900 font-medium">{participant.orderNumber}</div>
                    </div>
                    <div className="px-4 py-3">
                      <div className="text-xs font-medium text-gray-500 mb-1">Ticket ID</div>
                      <div className="text-sm text-gray-900 font-medium">{participant.ticketOrderNumber}</div>
                    </div>
                  </div>
                  <div className="border-t border-gray-200 px-4 py-3">
                    <div className="text-xs font-medium text-gray-500 mb-1">Ticket Class</div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-blue-700 font-medium">{participant.ticketClass}</span>
                    </div>
                  </div>
                  <div className="border-t border-gray-200 grid grid-cols-2 divide-x divide-gray-200">
                    <div className="px-4 py-3">
                      <div className="text-xs font-medium text-gray-500 mb-1">Mode of Attending</div>
                      <div className="text-sm text-gray-900">Venue Only</div>
                    </div>
                    <div className="px-4 py-3">
                      <div className="text-xs font-medium text-gray-500 mb-1">Source</div>
                      <div className="text-sm text-gray-900">Backstage</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-base font-bold text-gray-900">Attendee Details</h4>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                    Edit Details
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg border border-gray-200">
                  <div className="px-4 py-3">
                    <div className="text-xs font-medium text-gray-500 mb-1">First Name</div>
                    <div className="text-sm text-gray-900">{participant.name.split(' ')[0]}</div>
                  </div>
                  <div className="border-t border-gray-200 px-4 py-3">
                    <div className="text-xs font-medium text-gray-500 mb-1">Email</div>
                    <div className="text-sm text-gray-900">{participant.email}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'check-in-activity' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-bold text-gray-900 mb-4">Check-in History</h4>
                {isLoadingActivities ? (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-center">
                    <div className="text-sm text-gray-600">Loading activities...</div>
                  </div>
                ) : activities.length === 0 ? (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-center">
                    <div className="text-sm text-gray-600">No check-in activity yet</div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activities.map((activity) => {
                      const activityConfig = {
                        'check-in': {
                          label: 'Checked In',
                          color: 'bg-emerald-50 border-emerald-200',
                          textColor: 'text-emerald-900',
                          timeColor: 'text-emerald-700',
                          iconBg: 'bg-emerald-100',
                          iconColor: 'text-emerald-600',
                          Icon: LogIn
                        },
                        'check-out': {
                          label: 'Checked Out',
                          color: 'bg-red-50 border-red-200',
                          textColor: 'text-red-900',
                          timeColor: 'text-red-700',
                          iconBg: 'bg-red-100',
                          iconColor: 'text-red-600',
                          Icon: LogOut
                        },
                        'undo-check-in': {
                          label: 'Undo Check In',
                          color: 'bg-amber-50 border-amber-200',
                          textColor: 'text-amber-900',
                          timeColor: 'text-amber-700',
                          iconBg: 'bg-amber-100',
                          iconColor: 'text-amber-600',
                          Icon: RotateCcw
                        }
                      };

                      const config = activityConfig[activity.activity_type];
                      const ActivityIcon = config.Icon;
                      const formattedTime = new Date(activity.timestamp).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      });

                      return (
                        <div key={activity.id} className={`border rounded-lg px-4 py-3 ${config.color}`}>
                          <div className="flex items-center justify-between">
                            <div>
                              <div className={`text-sm font-semibold mb-1 ${config.textColor}`}>
                                {config.label}
                              </div>
                              <div className={`text-xs ${config.timeColor}`}>
                                {formattedTime}
                              </div>
                            </div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${config.iconBg}`}>
                              <ActivityIcon size={16} className={config.iconColor} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex-shrink-0 px-8 py-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
};
