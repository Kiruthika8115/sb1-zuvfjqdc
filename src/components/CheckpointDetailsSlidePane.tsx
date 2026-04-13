import React from 'react';
import { X, DoorOpen, Edit2, Copy, CheckCircle2, XCircle, Trash2, Users, Shield, MapPin, Activity } from 'lucide-react';
import { Button, Dropdown, DropdownItem } from './ui';
import { Checkpoint } from '../data/checkpointsData';

interface CheckpointDetailsSlidePaneProps {
  isOpen: boolean;
  onClose: () => void;
  checkpoint: Checkpoint | null;
  onEdit?: (checkpoint: Checkpoint) => void;
  onClone?: (checkpoint: Checkpoint) => void;
  onMarkActive?: (checkpoint: Checkpoint) => void;
  onMarkInactive?: (checkpoint: Checkpoint) => void;
  onDelete?: (checkpoint: Checkpoint) => void;
}

export const CheckpointDetailsSlidePane: React.FC<CheckpointDetailsSlidePaneProps> = ({
  isOpen,
  onClose,
  checkpoint,
  onEdit,
  onClone,
  onMarkActive,
  onMarkInactive,
  onDelete,
}) => {
  if (!isOpen || !checkpoint) return null;

  const getActionsLabel = (actions: string) => {
    switch (actions) {
      case 'check_in':
        return 'Check In Only';
      case 'check_out':
        return 'Check Out Only';
      case 'both':
        return 'Check In & Check Out';
      default:
        return actions;
    }
  };

  const getParticipantsDetails = (filter: any) => {
    if (filter?.all_participants) {
      return {
        summary: 'All Participants',
        categories: ['All attendees, exhibitors, sponsors, and speakers']
      };
    }

    const categories: string[] = [];

    if (filter?.attendees?.length > 0) {
      categories.push(`Attendees: ${filter.attendees.join(', ')}`);
    }
    if (filter?.exhibitors?.length > 0) {
      categories.push(`Exhibitors: ${filter.exhibitors.join(', ')}`);
    }
    if (filter?.sponsors?.length > 0) {
      categories.push(`Sponsors: ${filter.sponsors.join(', ')}`);
    }
    if (filter?.speakers?.length > 0) {
      categories.push(`Speakers: ${filter.speakers.join(', ')}`);
    }

    if (categories.length === 0) {
      return {
        summary: 'No Participants Selected',
        categories: ['No participant categories configured']
      };
    }

    const allCategories = [
      ...(filter?.attendees || []),
      ...(filter?.exhibitors || []),
      ...(filter?.sponsors || []),
      ...(filter?.speakers || [])
    ];

    return {
      summary: allCategories.length === 1
        ? allCategories[0]
        : allCategories.length > 2
          ? `${allCategories.slice(0, 2).join(', ')} +${allCategories.length - 2} more`
          : allCategories.join(', '),
      categories
    };
  };

  const participantsInfo = getParticipantsDetails(checkpoint.participant_filter);
  const formattedDate = new Date(checkpoint.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 flex flex-col">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <DoorOpen size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {checkpoint.name}
              </h2>
              <p className="text-sm text-blue-100 mt-0.5">
                Checkpoint Details
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Status</h3>
                <span
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${
                    checkpoint.is_active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {checkpoint.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                {checkpoint.is_active
                  ? 'This checkpoint is currently active and accepting check-ins'
                  : 'This checkpoint is currently inactive and not accepting check-ins'}
              </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MapPin size={20} className="text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Checkpoint Area</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Area Type</div>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium bg-blue-100 text-blue-800">
                    {checkpoint.area_type.charAt(0).toUpperCase() + checkpoint.area_type.slice(1)} Level
                  </span>
                </div>

                {checkpoint.area_name && (
                  <div>
                    <div className="text-sm font-medium text-gray-500 mb-1">Area Name</div>
                    <div className="text-sm text-gray-900">{checkpoint.area_name}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users size={20} className="text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Applicable Participants</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Overview</div>
                  <div className="text-sm text-gray-900 font-medium">{participantsInfo.summary}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-2">Category Breakdown</div>
                  <div className="space-y-1.5">
                    {participantsInfo.categories.map((category, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 flex-shrink-0" />
                        <div className="text-sm text-gray-700">{category}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Activity size={20} className="text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Actions Allowed</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-900 font-medium">
                    {getActionsLabel(checkpoint.actions_allowed)}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-2">
                    {(checkpoint.actions_allowed === 'check_in' || checkpoint.actions_allowed === 'both') && (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-green-600" />
                        <span className="text-sm text-gray-700">Check-in allowed</span>
                      </div>
                    )}
                    {(checkpoint.actions_allowed === 'check_out' || checkpoint.actions_allowed === 'both') && (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-green-600" />
                        <span className="text-sm text-gray-700">Check-out allowed</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Shield size={20} className="text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Associated Kiosk</h3>
              </div>

              <div>
                {checkpoint.associated_kiosk ? (
                  <div className="text-sm text-gray-900">{checkpoint.associated_kiosk}</div>
                ) : (
                  <div className="text-sm text-gray-500 italic">No kiosk assigned</div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Checkpoint ID</div>
                  <div className="text-sm text-gray-900 font-mono">{checkpoint.id}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Event ID</div>
                  <div className="text-sm text-gray-900 font-mono">{checkpoint.event_id}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Created At</div>
                  <div className="text-sm text-gray-900">{formattedDate}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-8 py-5 bg-gray-50">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {onEdit && (
                <Button
                  variant="primary"
                  className="gap-2"
                  onClick={() => onEdit(checkpoint)}
                >
                  <Edit2 size={16} />
                  <span>Edit</span>
                </Button>
              )}

              {onClone && (
                <Button
                  variant="secondary"
                  className="gap-2"
                  onClick={() => onClone(checkpoint)}
                >
                  <Copy size={16} />
                  <span>Clone</span>
                </Button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {checkpoint.is_active ? (
                onMarkInactive && (
                  <Button
                    variant="danger"
                    className="gap-2"
                    onClick={() => onMarkInactive(checkpoint)}
                  >
                    <XCircle size={16} />
                    <span>Mark as Inactive</span>
                  </Button>
                )
              ) : (
                onMarkActive && (
                  <Button
                    variant="secondary"
                    className="gap-2"
                    onClick={() => onMarkActive(checkpoint)}
                  >
                    <CheckCircle2 size={16} />
                    <span>Mark as Active</span>
                  </Button>
                )
              )}

              {onDelete && (
                <Button
                  variant="danger"
                  className="gap-2"
                  onClick={() => onDelete(checkpoint)}
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
