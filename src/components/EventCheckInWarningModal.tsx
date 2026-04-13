import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Button } from './ui';

interface EventCheckInWarningModalProps {
  isOpen: boolean;
  participantName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const EventCheckInWarningModal: React.FC<EventCheckInWarningModalProps> = ({
  isOpen,
  participantName,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <AlertCircle size={20} className="text-blue-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Event Check-In Required</h2>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-gray-700 leading-relaxed">
            <span className="font-semibold text-gray-900">{participantName}</span> is not checked into the event yet. On proceeding, he/she will automatically be checked into the event.
          </p>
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
