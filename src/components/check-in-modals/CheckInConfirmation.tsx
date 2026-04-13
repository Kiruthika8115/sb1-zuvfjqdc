import React from 'react';
import { CheckCircle } from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface Session {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location?: string;
  category?: string;
  categoryColor?: string;
}

interface CheckInConfirmationProps {
  participant: Participant;
  session: Session;
  paymentOption?: 'pay-later' | 'mark-as-paid';
  paymentMode?: string;
  skipPaymentOptions?: boolean;
}

export const CheckInConfirmation: React.FC<CheckInConfirmationProps> = ({
  participant,
  session,
  paymentOption,
  paymentMode,
  skipPaymentOptions = false
}) => {
  return (
    <div className="text-center py-8">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle size={40} className="text-green-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Check In</h3>
      <p className="text-gray-600 mb-6">
        Click the button below to complete the check-in process for <span className="font-semibold">{participant.name}</span>
      </p>
      <div className="bg-gray-50 rounded-lg p-5 text-left max-w-md mx-auto">
        <div className="space-y-3">
          <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
            <span className="text-gray-600 font-medium">Attendee:</span>
            <span className="text-gray-900 font-semibold">{participant.name}</span>

            <span className="text-gray-600 font-medium">Session:</span>
            <span className="text-gray-900 font-semibold">{session.title}</span>

            {!skipPaymentOptions && (
              <>
                <span className="text-gray-600 font-medium">Payment:</span>
                <span className="text-gray-900 font-semibold">
                  {paymentOption === 'pay-later' ? 'Pay Later' : `Paid via ${paymentMode || 'N/A'}`}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
