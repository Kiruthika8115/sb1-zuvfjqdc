import React from 'react';
import { UserCheck, UserX, CheckCircle, XCircle, Clock, Users, LucideIcon } from 'lucide-react';

type StatType = 'all' | 'registered' | 'attended' | 'checked-in' | 'yet-to-check-in' | 'checked-out' | 'yet-to-register';

interface StatItem {
  type: StatType;
  label: string;
  count: number;
  icon: LucideIcon;
  color: string;
}

interface SessionCheckInStatsProps {
  selectedStat: StatType;
  onStatSelect: (stat: StatType) => void;
  registrationRequired: boolean;
  checkOutEnabled: boolean;
  statCounts: {
    all: number;
    registered: number;
    attended: number;
    checkedIn: number;
    yetToCheckIn: number;
    checkedOut: number;
    yetToRegister: number;
  };
}

export const SessionCheckInStats: React.FC<SessionCheckInStatsProps> = ({
  selectedStat,
  onStatSelect,
  registrationRequired,
  checkOutEnabled,
  statCounts
}) => {
  const statsNoRegistration: StatItem[] = [
    { type: 'attended', label: 'Attended', count: statCounts.attended, icon: Users, color: 'blue' },
    { type: 'checked-in', label: 'Checked In', count: statCounts.checkedIn, icon: UserCheck, color: 'emerald' },
    { type: 'yet-to-check-in', label: 'Yet to Check In', count: statCounts.yetToCheckIn, icon: UserX, color: 'amber' },
    ...(checkOutEnabled ? [{ type: 'checked-out' as StatType, label: 'Checked Out', count: statCounts.checkedOut, icon: XCircle, color: 'red' }] : [])
  ];

  const statsWithRegistration: StatItem[] = [
    { type: 'registered', label: 'Registered', count: statCounts.registered, icon: CheckCircle, color: 'purple' },
    { type: 'attended', label: 'Attended', count: statCounts.attended, icon: Users, color: 'blue' },
    { type: 'checked-in', label: 'Checked In', count: statCounts.checkedIn, icon: UserCheck, color: 'emerald' },
    { type: 'yet-to-check-in', label: 'Yet to Check In', count: statCounts.yetToCheckIn, icon: UserX, color: 'amber' },
    ...(checkOutEnabled ? [{ type: 'checked-out' as StatType, label: 'Checked Out', count: statCounts.checkedOut, icon: XCircle, color: 'red' }] : []),
    { type: 'yet-to-register', label: 'Yet to Register', count: statCounts.yetToRegister, icon: Clock, color: 'gray' }
  ];

  const stats = registrationRequired ? statsWithRegistration : statsNoRegistration;

  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      selectedBorder: 'border-emerald-500',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      countColor: 'text-emerald-600',
      labelColor: 'text-emerald-900'
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      selectedBorder: 'border-amber-500',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      countColor: 'text-amber-600',
      labelColor: 'text-amber-900'
    },
    gray: {
      bg: 'bg-gray-50',
      border: 'border-gray-200',
      selectedBorder: 'border-gray-400',
      iconBg: 'bg-gray-200',
      iconColor: 'text-gray-700',
      countColor: 'text-gray-700',
      labelColor: 'text-gray-900'
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      selectedBorder: 'border-purple-500',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      countColor: 'text-purple-600',
      labelColor: 'text-purple-900'
    },
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      selectedBorder: 'border-blue-500',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      countColor: 'text-blue-600',
      labelColor: 'text-blue-900'
    },
    red: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      selectedBorder: 'border-red-500',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      countColor: 'text-red-600',
      labelColor: 'text-red-900'
    }
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex-shrink-0">
      <div className="p-4 space-y-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isSelected = selectedStat === stat.type;
          const colors = colorClasses[stat.color as keyof typeof colorClasses];

          return (
            <button
              key={stat.type}
              onClick={() => onStatSelect(stat.type)}
              className={`w-full text-left px-3 py-3 rounded-lg transition-all border-2 ${colors.bg} ${
                isSelected ? colors.selectedBorder : colors.border
              } ${isSelected ? 'shadow-md' : 'hover:shadow-sm'}`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg ${colors.iconBg} flex-shrink-0`}>
                  <Icon size={16} className={colors.iconColor} />
                </div>
                <div className={`text-xs font-medium ${colors.labelColor} flex-1`}>
                  {stat.label}
                </div>
                <div className={`text-lg font-bold ${colors.countColor}`}>
                  {stat.count}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
