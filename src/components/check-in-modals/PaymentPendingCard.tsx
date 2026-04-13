import React from 'react';
import { AlertTriangle, ChevronRight } from 'lucide-react';

interface PaymentPendingCardProps {
  pendingAmount: string;
  ticketPendingAmount?: number;
  sessionPrice?: number;
  showBreakdown: boolean;
  onToggleBreakdown: () => void;
}

export const PaymentPendingCard: React.FC<PaymentPendingCardProps> = ({
  pendingAmount,
  ticketPendingAmount,
  sessionPrice,
  showBreakdown,
  onToggleBreakdown
}) => {
  const hasBreakdown = ticketPendingAmount && ticketPendingAmount > 0 && sessionPrice && sessionPrice > 0;

  return (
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
            onClick={onToggleBreakdown}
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
                  <span className="font-medium text-gray-900">AED {ticketPendingAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">Session Payment</span>
                  <span className="font-medium text-gray-900">AED {sessionPrice.toFixed(2)}</span>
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
  );
};
