import React from 'react';
import { ChevronDown } from 'lucide-react';

interface PaymentOptionsFormProps {
  paymentOption: 'pay-later' | 'mark-as-paid';
  paymentMode: string;
  paymentTransactionId: string;
  paymentNotes: string;
  showPaymentModeError: boolean;
  onPaymentOptionChange: (option: 'pay-later' | 'mark-as-paid') => void;
  onPaymentModeChange: (value: string) => void;
  onPaymentTransactionIdChange: (value: string) => void;
  onPaymentNotesChange: (value: string) => void;
}

export const PaymentOptionsForm: React.FC<PaymentOptionsFormProps> = ({
  paymentOption,
  paymentMode,
  paymentTransactionId,
  paymentNotes,
  showPaymentModeError,
  onPaymentOptionChange,
  onPaymentModeChange,
  onPaymentTransactionIdChange,
  onPaymentNotesChange
}) => {
  return (
    <>
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-4">Select Payment Option</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer p-4 border-2 rounded-lg transition-colors hover:bg-gray-50"
                 style={{
                   borderColor: paymentOption === 'pay-later' ? '#4757f2' : '#e5e7eb',
                   backgroundColor: paymentOption === 'pay-later' ? '#f8f9ff' : 'white'
                 }}>
            <input
              type="radio"
              name="payment"
              value="pay-later"
              checked={paymentOption === 'pay-later'}
              onChange={() => onPaymentOptionChange('pay-later')}
              className="w-5 h-5 text-[#4757f2] focus:ring-[#4757f2]"
            />
            <div className="flex-1">
              <span className="text-sm font-medium text-gray-900 flex items-center gap-2">
                Pay Later
                <button
                  className="text-gray-400 hover:text-gray-600"
                  title="When you select this option, the order will be listed as an unpaid order in the Orders tab."
                  type="button"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M8 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="8" cy="5" r="0.5" fill="currentColor"/>
                  </svg>
                </button>
              </span>
              <p className="text-xs text-gray-600 mt-1">Payment will be collected later</p>
            </div>
          </label>

          <label className="flex items-center gap-3 cursor-pointer p-4 border-2 rounded-lg transition-colors hover:bg-gray-50"
                 style={{
                   borderColor: paymentOption === 'mark-as-paid' ? '#4757f2' : '#e5e7eb',
                   backgroundColor: paymentOption === 'mark-as-paid' ? '#f8f9ff' : 'white'
                 }}>
            <input
              type="radio"
              name="payment"
              value="mark-as-paid"
              checked={paymentOption === 'mark-as-paid'}
              onChange={() => onPaymentOptionChange('mark-as-paid')}
              className="w-5 h-5 text-[#4757f2] focus:ring-[#4757f2]"
            />
            <div className="flex-1">
              <span className="text-sm font-medium text-gray-900">Mark as Paid</span>
              <p className="text-xs text-gray-600 mt-1">Payment has been received</p>
            </div>
          </label>
        </div>
      </div>

      {paymentOption === 'mark-as-paid' && (
        <>
          <div>
            <label className="block text-base font-semibold text-gray-900 mb-2">
              Payment Mode <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                value={paymentMode}
                onChange={(e) => onPaymentModeChange(e.target.value)}
                className={`w-full px-4 py-3 bg-white border ${
                  showPaymentModeError ? 'border-red-500' : 'border-gray-300'
                } rounded-lg text-sm text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent`}
              >
                <option value=""></option>
                <option value="card">Card</option>
                <option value="cash">Cash</option>
                <option value="upi">UPI</option>
                <option value="bank-transfer">Bank Transfer</option>
                <option value="complimentary">Complimentary</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" size={20} />
            </div>
            {showPaymentModeError && (
              <p className="mt-1 text-sm text-red-600">Payment mode is required</p>
            )}
          </div>

          <div>
            <label className="block text-base font-semibold text-gray-900 mb-2">
              Payment Transaction ID
            </label>
            <input
              type="text"
              value={paymentTransactionId}
              onChange={(e) => onPaymentTransactionIdChange(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent"
              placeholder=""
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-base font-semibold text-gray-900">
                Payment Notes
              </label>
              <span className="text-sm text-gray-500">{paymentNotes.length} / 140</span>
            </div>
            <textarea
              value={paymentNotes}
              onChange={(e) => onPaymentNotesChange(e.target.value.slice(0, 140))}
              rows={4}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-[#4757f2] focus:border-transparent"
              placeholder=""
            />
          </div>
        </>
      )}
    </>
  );
};
