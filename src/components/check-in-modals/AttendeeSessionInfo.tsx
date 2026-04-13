import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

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

interface AttendeeSessionInfoProps {
  participant: Participant;
  session: Session;
}

const getAvatarColor = (name: string) => {
  const colors = [
    'bg-orange-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-yellow-500'
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export const AttendeeSessionInfo: React.FC<AttendeeSessionInfoProps> = ({
  participant,
  session
}) => {
  return (
    <div className="bg-gray-50 rounded-lg p-5 space-y-6">
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-3">Attendee</h3>
        <div className="flex items-center gap-3">
          {participant.avatar ? (
            <img
              src={participant.avatar}
              alt={participant.name}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className={`w-12 h-12 rounded-full ${getAvatarColor(participant.name)} flex items-center justify-center text-white font-semibold text-lg`}>
              {participant.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <p className="font-semibold text-gray-900">{participant.name}</p>
            <p className="text-sm text-gray-600">{participant.email}</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-3">Session</h3>
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900 text-base">{session.title}</h4>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-gray-400" />
              <span>{session.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-gray-400" />
              <span>{session.startTime} - {session.endTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-gray-400" />
              <span>{session.location || 'TBA'}</span>
            </div>
          </div>

          {session.category && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border"
                 style={{
                   backgroundColor: session.categoryColor ? `var(--${session.categoryColor}-100, #f0fdf4)` : undefined,
                   borderColor: session.categoryColor ? `var(--${session.categoryColor}-200, #bbf7d0)` : undefined,
                   color: session.categoryColor ? `var(--${session.categoryColor}-700, #15803d)` : undefined
                 }}>
              <span className={`w-2 h-2 rounded-full ${session.categoryColor === 'green' ? 'bg-green-500' : 'bg-gray-500'}`}></span>
              <span>{session.category}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
