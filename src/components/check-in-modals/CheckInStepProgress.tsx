import React from 'react';
import { CheckCircle } from 'lucide-react';

type Step = 'review' | 'payment' | 'checkin';

interface CheckInStepProgressProps {
  currentStep: Step;
}

export const CheckInStepProgress: React.FC<CheckInStepProgressProps> = ({ currentStep }) => {
  return (
    <div className="flex items-center gap-3 max-w-md">
      <div className={`flex items-center gap-2 ${currentStep === 'review' ? 'text-[#4757f2]' : 'text-green-600'}`}>
        {currentStep === 'review' ? (
          <div className="w-7 h-7 rounded-full bg-[#4757f2] text-white flex items-center justify-center text-xs font-semibold">1</div>
        ) : (
          <CheckCircle size={22} />
        )}
        <span className="text-sm font-medium whitespace-nowrap">Review</span>
      </div>
      <div className="w-12 h-px bg-gray-300"></div>
      <div className={`flex items-center gap-2 ${currentStep === 'payment' ? 'text-[#4757f2]' : currentStep === 'checkin' ? 'text-green-600' : 'text-gray-400'}`}>
        {currentStep === 'checkin' ? (
          <CheckCircle size={22} />
        ) : (
          <div className={`w-7 h-7 rounded-full ${currentStep === 'payment' ? 'bg-[#4757f2] text-white' : 'bg-gray-200 text-gray-600'} flex items-center justify-center text-xs font-semibold`}>2</div>
        )}
        <span className="text-sm font-medium whitespace-nowrap">Payment</span>
      </div>
      <div className="w-12 h-px bg-gray-300"></div>
      <div className={`flex items-center gap-2 ${currentStep === 'checkin' ? 'text-[#4757f2]' : 'text-gray-400'}`}>
        <div className={`w-7 h-7 rounded-full ${currentStep === 'checkin' ? 'bg-[#4757f2] text-white' : 'bg-gray-200 text-gray-600'} flex items-center justify-center text-xs font-semibold`}>3</div>
        <span className="text-sm font-medium whitespace-nowrap">Check In</span>
      </div>
    </div>
  );
};
