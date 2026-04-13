import React, { useState, useEffect } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { PaymentPendingCard } from './check-in-modals/PaymentPendingCard';
import { AttendeeSessionInfo } from './check-in-modals/AttendeeSessionInfo';
import { CheckInStepProgress } from './check-in-modals/CheckInStepProgress';
import { PaymentOptionsForm } from './check-in-modals/PaymentOptionsForm';
import { CheckInConfirmation } from './check-in-modals/CheckInConfirmation';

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

interface Participant {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface RegisterAndCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  participant: Participant;
  session: Session;
  onConfirm: (paymentOption: 'pay-later' | 'mark-as-paid', paymentMode?: string, paymentNotes?: string, paymentTransactionId?: string) => void;
  mode?: 'register-and-check-in' | 'check-in-only';
  pendingAmount?: string;
  ticketPendingAmount?: number;
  sessionPrice?: number;
  skipPaymentOptions?: boolean;
}

type Step = 'review' | 'payment' | 'checkin';

export const RegisterAndCheckInModal: React.FC<RegisterAndCheckInModalProps> = ({
  isOpen,
  onClose,
  participant,
  session,
  onConfirm,
  mode = 'register-and-check-in',
  pendingAmount = 'AED 100.00',
  ticketPendingAmount,
  sessionPrice,
  skipPaymentOptions = false
}) => {
  const [currentStep, setCurrentStep] = useState<Step>('review');
  const [paymentOption, setPaymentOption] = useState<'pay-later' | 'mark-as-paid'>('pay-later');
  const [paymentMode, setPaymentMode] = useState<string>('');
  const [paymentTransactionId, setPaymentTransactionId] = useState<string>('');
  const [paymentNotes, setPaymentNotes] = useState<string>('');
  const [showPaymentModeError, setShowPaymentModeError] = useState(false);

  const hasBreakdown = ticketPendingAmount && ticketPendingAmount > 0 && sessionPrice && sessionPrice > 0;
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (skipPaymentOptions) {
        setCurrentStep('checkin');
      } else {
        setCurrentStep('review');
      }
      setPaymentOption('pay-later');
      setPaymentMode('');
      setPaymentTransactionId('');
      setPaymentNotes('');
      setShowPaymentModeError(false);
    }
  }, [isOpen, skipPaymentOptions]);

  if (!isOpen) return null;

  const isCheckInOnly = mode === 'check-in-only';
  const modalTitle = isCheckInOnly ? 'Session Check In' : 'Register and Check In';
  const hasPaymentPending = (ticketPendingAmount && ticketPendingAmount > 0) || (sessionPrice && sessionPrice > 0);

  const handleContinueFromReview = () => {
    if (skipPaymentOptions) {
      setCurrentStep('checkin');
    } else {
      setCurrentStep('payment');
    }
  };

  const handleContinueFromPayment = () => {
    if (paymentOption === 'mark-as-paid' && !paymentMode) {
      setShowPaymentModeError(true);
      return;
    }
    setCurrentStep('checkin');
  };

  const handleCheckIn = () => {
    if (skipPaymentOptions) {
      onConfirm('pay-later');
    } else {
      onConfirm(paymentOption, paymentMode || undefined, paymentNotes || undefined, paymentTransactionId || undefined);
    }
    onClose();
  };

  const handlePaymentModeChange = (value: string) => {
    setPaymentMode(value);
    if (value) {
      setShowPaymentModeError(false);
    }
  };

  const getStepTitle = () => {
    if (currentStep === 'review') return modalTitle;
    if (currentStep === 'payment') return 'Payment Options';
    return 'Check In Confirmation';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">{getStepTitle()}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          {!skipPaymentOptions && <CheckInStepProgress currentStep={currentStep} />}
        </div>

        <div className="p-6 space-y-6">
          {currentStep === 'review' && (
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-amber-800">
                  Tax won't be applied for on spot registrations
                </p>
              </div>

              {hasPaymentPending && (
                <PaymentPendingCard
                  pendingAmount={pendingAmount}
                  ticketPendingAmount={ticketPendingAmount}
                  sessionPrice={sessionPrice}
                  showBreakdown={showBreakdown}
                  onToggleBreakdown={() => setShowBreakdown(!showBreakdown)}
                />
              )}

              <AttendeeSessionInfo participant={participant} session={session} />
            </>
          )}

          {currentStep === 'payment' && !skipPaymentOptions && (
            <>
              {hasPaymentPending && (
                <PaymentPendingCard
                  pendingAmount={pendingAmount}
                  ticketPendingAmount={ticketPendingAmount}
                  sessionPrice={sessionPrice}
                  showBreakdown={showBreakdown}
                  onToggleBreakdown={() => setShowBreakdown(!showBreakdown)}
                />
              )}

              <PaymentOptionsForm
                paymentOption={paymentOption}
                paymentMode={paymentMode}
                paymentTransactionId={paymentTransactionId}
                paymentNotes={paymentNotes}
                showPaymentModeError={showPaymentModeError}
                onPaymentOptionChange={setPaymentOption}
                onPaymentModeChange={handlePaymentModeChange}
                onPaymentTransactionIdChange={setPaymentTransactionId}
                onPaymentNotesChange={setPaymentNotes}
              />
            </>
          )}

          {currentStep === 'checkin' && (
            <>
              {skipPaymentOptions ? (
                <>
                  {hasPaymentPending && (
                    <PaymentPendingCard
                      pendingAmount={pendingAmount}
                      ticketPendingAmount={ticketPendingAmount}
                      sessionPrice={sessionPrice}
                      showBreakdown={showBreakdown}
                      onToggleBreakdown={() => setShowBreakdown(!showBreakdown)}
                    />
                  )}

                  <AttendeeSessionInfo participant={participant} session={session} />
                </>
              ) : (
                <CheckInConfirmation
                  participant={participant}
                  session={session}
                  paymentOption={paymentOption}
                  paymentMode={paymentMode}
                  skipPaymentOptions={skipPaymentOptions}
                />
              )}
            </>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between gap-3">
          {currentStep !== 'review' && !skipPaymentOptions && (
            <button
              onClick={() => {
                if (currentStep === 'payment') setCurrentStep('review');
                if (currentStep === 'checkin') {
                  setCurrentStep('payment');
                }
              }}
              className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors"
            >
              Back
            </button>
          )}
          <div className="flex-1"></div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors"
          >
            Cancel
          </button>
          {currentStep === 'review' && (
            <button
              onClick={handleContinueFromReview}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#4757f2] hover:bg-[#3646d9] rounded-lg transition-colors"
            >
              Continue
            </button>
          )}
          {currentStep === 'payment' && (
            <button
              onClick={handleContinueFromPayment}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#4757f2] hover:bg-[#3646d9] rounded-lg transition-colors"
            >
              Continue
            </button>
          )}
          {currentStep === 'checkin' && (
            <button
              onClick={handleCheckIn}
              className="px-5 py-2.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
            >
              {skipPaymentOptions ? (isCheckInOnly ? 'Continue to Check In' : 'Register and Check In') : (isCheckInOnly ? 'Check In' : 'Register and Check In')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
