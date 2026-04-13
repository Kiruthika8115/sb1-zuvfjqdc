import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, Users, MapPin, ChevronRight, UserCog } from 'lucide-react';
import { Card } from '../../components/ui';

export const EventDayScreen: React.FC = () => {
  const navigate = useNavigate();
  const { spaceId, eventId } = useParams<{ spaceId: string; eventId: string }>();

  const checkInTypes = [
    {
      title: 'Event Check In',
      description: 'Check in attendees as they arrive at the event venue. Track overall attendance and generate real-time reports.',
      icon: <Calendar size={32} className="text-[#4757f2]" />,
      bgColor: 'bg-[#4757f2]/10',
      onClick: () => {}
    },
    {
      title: 'Session Check In',
      description: 'Monitor attendance for individual sessions and workshops. Track which sessions are most popular and gather participation data.',
      icon: <Users size={32} className="text-green-600" />,
      bgColor: 'bg-green-100',
      onClick: () => navigate(`/${spaceId}/event/${eventId}/session-check-in`)
    },
    {
      title: 'Zone Check In',
      description: 'Manage check-ins for specific zones, booths, or areas within the event. Control access to restricted areas and track zone traffic.',
      icon: <MapPin size={32} className="text-blue-600" />,
      bgColor: 'bg-blue-100',
      onClick: () => {}
    }
  ];

  const staffManagement = {
    title: 'Manage Check-In Staff',
    description: 'Assign and manage staff members responsible for check-ins. Configure permissions and access levels for your team.',
    icon: <UserCog size={32} className="text-purple-600" />,
    bgColor: 'bg-purple-100',
    onClick: () => navigate(`/${spaceId}/event/${eventId}/team/members?tab=check-in-staff`)
  };

  return (
    <div className="h-full p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Event Day Management</h1>
          <p className="text-gray-600">
            Real-time check-in management and attendance tracking for your event
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Check-In Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {checkInTypes.map((option, index) => (
                <Card
                  key={index}
                  className="p-6 hover:shadow-lg transition-all cursor-pointer group flex flex-col"
                  onClick={option.onClick}
                >
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`p-4 rounded-lg ${option.bgColor} flex-shrink-0`}>
                      {option.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{option.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{option.description}</p>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-gray-400 group-hover:text-[#4757f2] transition-colors"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Staff Management</h2>
            <Card
              className="p-6 hover:shadow-lg transition-all cursor-pointer group"
              onClick={staffManagement.onClick}
            >
              <div className="flex items-start gap-4">
                <div className={`p-4 rounded-lg ${staffManagement.bgColor} flex-shrink-0`}>
                  {staffManagement.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{staffManagement.title}</h3>
                    <ChevronRight
                      size={20}
                      className="text-gray-400 group-hover:text-[#4757f2] transition-colors"
                    />
                  </div>
                  <p className="text-gray-600 leading-relaxed">{staffManagement.description}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Card className="p-6 bg-[#4757f2]/5 border-[#4757f2]/20">
          <div className="flex items-start gap-3">
            <div className="w-1.5 h-6 bg-[#4757f2] rounded-full flex-shrink-0 mt-0.5"></div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Quick Tip</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Ensure your check-in devices are properly configured and tested before the event starts.
                Having backup devices and internet connectivity ensures smooth operations on event day.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
