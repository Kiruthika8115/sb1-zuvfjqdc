import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogIn, LogOut, Undo, User, Clock, Edit, UserPlus } from 'lucide-react';

interface ParticipantActionMenuProps {
  participantId: string;
  participantStatus: 'yet-to-register' | 'yet-to-check-in' | 'checked-in' | 'checked-out';
  registrationRequired: boolean;
  checkOutEnabled: boolean;
  onAction: (action: string) => void;
  primaryActionDisabled?: boolean;
  disabledTooltip?: string;
}

export const ParticipantActionMenu: React.FC<ParticipantActionMenuProps> = ({
  participantStatus,
  registrationRequired,
  checkOutEnabled,
  onAction,
  primaryActionDisabled = false,
  disabledTooltip = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getPrimaryAction = () => {
    switch (participantStatus) {
      case 'yet-to-register':
        return { label: 'Register and Check In', icon: UserPlus, color: 'blue' };
      case 'yet-to-check-in':
        return { label: 'Check In', icon: LogIn, color: 'green' };
      case 'checked-in':
        if (checkOutEnabled) {
          return { label: 'Check Out', icon: LogOut, color: 'red' };
        } else {
          return { label: 'Undo Check In', icon: Undo, color: 'yellow' };
        }
      case 'checked-out':
        return { label: 'Check In', icon: LogIn, color: 'green' };
    }
  };

  const getDropdownActions = () => {
    if (registrationRequired) {
      switch (participantStatus) {
        case 'yet-to-register':
          return [
            { label: 'View Profile', icon: User, action: 'view-profile' },
            { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
          ];
        case 'yet-to-check-in':
          return [
            { label: 'View Profile', icon: User, action: 'view-profile' },
            { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
          ];
        case 'checked-in':
          if (checkOutEnabled) {
            return [
              { label: 'Undo Check In', icon: Undo, action: 'undo-check-in' },
              { label: 'View Profile', icon: User, action: 'view-profile' },
              { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
            ];
          } else {
            return [
              { label: 'View Profile', icon: User, action: 'view-profile' },
              { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
            ];
          }
        case 'checked-out':
          return [
            { label: 'View Profile', icon: User, action: 'view-profile' },
            { label: 'Edit Log Time', icon: Edit, action: 'edit-log-time' }
          ];
      }
    } else {
      switch (participantStatus) {
        case 'yet-to-check-in':
          return [
            { label: 'View Profile', icon: User, action: 'view-profile' },
            { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
          ];
        case 'checked-in':
          if (checkOutEnabled) {
            return [
              { label: 'Undo Check In', icon: Undo, action: 'undo-check-in' },
              { label: 'View Profile', icon: User, action: 'view-profile' },
              { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
            ];
          } else {
            return [
              { label: 'View Profile', icon: User, action: 'view-profile' },
              { label: 'Add Log Time', icon: Clock, action: 'add-log-time' }
            ];
          }
        case 'checked-out':
          return [
            { label: 'View Profile', icon: User, action: 'view-profile' },
            { label: 'Edit Log Time', icon: Edit, action: 'edit-log-time' }
          ];
        default:
          return [];
      }
    }
    return [];
  };

  const primaryAction = getPrimaryAction();
  const dropdownActions = getDropdownActions();
  const PrimaryIcon = primaryAction.icon;

  const getColorClasses = (color: string, isDropdownButton: boolean = false) => {
    const baseClasses = isDropdownButton ? 'border-l-0' : '';
    switch (color) {
      case 'blue':
        return `${baseClasses} border-[#4757f2] text-[#4757f2] hover:bg-blue-50`;
      case 'green':
        return `${baseClasses} border-green-600 text-green-600 hover:bg-green-50`;
      case 'red':
        return `${baseClasses} border-red-600 text-red-600 hover:bg-red-50`;
      case 'yellow':
        return `${baseClasses} border-amber-600 text-amber-600 hover:bg-amber-50`;
      default:
        return `${baseClasses} border-gray-600 text-gray-600 hover:bg-gray-50`;
    }
  };

  const handlePrimaryAction = () => {
    if (primaryActionDisabled) return;

    if (participantStatus === 'checked-in') {
      if (checkOutEnabled) {
        onAction('check-out');
      } else {
        onAction('undo-check-in');
      }
    } else {
      const actionMap: Record<string, string> = {
        'yet-to-register': 'register-and-check-in',
        'yet-to-check-in': 'check-in',
        'checked-out': 'check-in'
      };
      onAction(actionMap[participantStatus]);
    }
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {dropdownActions.length > 0 ? (
        <div className="inline-flex relative">
          <div
            className="relative"
            onMouseEnter={() => primaryActionDisabled && setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <button
              onClick={handlePrimaryAction}
              disabled={primaryActionDisabled}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border ${
                primaryActionDisabled
                  ? 'border-gray-300 text-gray-400 bg-gray-50 cursor-not-allowed'
                  : getColorClasses(primaryAction.color)
              } rounded-l-lg transition-colors text-sm font-medium whitespace-nowrap`}
            >
              <PrimaryIcon size={16} className="flex-shrink-0" />
              <span className="hidden sm:inline">{primaryAction.label}</span>
            </button>
            {showTooltip && disabledTooltip && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-50 pointer-events-none">
                {disabledTooltip}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`inline-flex items-center justify-center px-2 py-2 border ${getColorClasses(primaryAction.color, true)} rounded-r-lg transition-colors`}
          >
            <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      ) : (
        <div
          className="relative"
          onMouseEnter={() => primaryActionDisabled && setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <button
            onClick={handlePrimaryAction}
            disabled={primaryActionDisabled}
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border ${
              primaryActionDisabled
                ? 'border-gray-300 text-gray-400 bg-gray-50 cursor-not-allowed'
                : getColorClasses(primaryAction.color)
            } rounded-lg transition-colors text-sm font-medium whitespace-nowrap`}
          >
            <PrimaryIcon size={16} className="flex-shrink-0" />
            <span className="hidden sm:inline">{primaryAction.label}</span>
          </button>
          {showTooltip && disabledTooltip && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap z-50 pointer-events-none">
              {disabledTooltip}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
            </div>
          )}
        </div>
      )}

      {isOpen && dropdownActions.length > 0 && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
          {dropdownActions.map((action, index) => {
            const ActionIcon = action.icon;
            return (
              <button
                key={index}
                onClick={() => {
                  onAction(action.action);
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
              >
                <ActionIcon size={16} className="text-gray-500 flex-shrink-0" />
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
