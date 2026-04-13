import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from './ui';

interface UndoCheckInWarningModalProps {
  isOpen: boolean;
  participantName: string;
  actionType: 'register-and-check-in' | 'check-in-only';
  onConfirm: () => void;
  onCancel: () => void;
}

export const UndoCheckInWarningModal: React.FC<UndoCheckInWarningModalProps> = ({
  isOpen,
  participantName,
  actionType,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  const actionLabel = actionType === 'register-and-check-in'
    ? 'Register and Check In'
    : 'Check In';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={20} className="text-amber-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Undo Check In</h2>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            You are about to undo check-in for <span className="font-semibold text-gray-900">{participantName}</span>.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-amber-900 leading-relaxed">
              The payment recorded for the order through previous {actionLabel} action won&apos;t revert.
              If needed, you can manually mark the order as UNPAID under <span className="font-semibold">Registrations &rarr; Orders</span> tab and cancel the tickets.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-gray-50 rounded-b-xl">
          <Button
            variant="secondary"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
          >
            Proceed
          </Button>
        </div>
      </div>
    </div>
  );
};
