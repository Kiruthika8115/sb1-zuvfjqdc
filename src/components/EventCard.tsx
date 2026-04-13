import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MoreVertical, Calendar, MapPin, Users, DollarSign, Eye, Copy, XCircle, Trash2 } from 'lucide-react';
import { Event } from '../types';
import { Card, Dropdown, DropdownItem } from './ui';

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const navigate = useNavigate();
  const { spaceId } = useParams<{ spaceId: string }>();
  const statusColors: Record<string, string> = {
    live: 'bg-green-100 text-green-700',
    running: 'bg-blue-100 text-blue-700',
    draft: 'bg-gray-100 text-gray-700',
    past: 'bg-gray-100 text-gray-500',
    cancelled: 'bg-red-100 text-red-700',
    trash: 'bg-gray-100 text-gray-400'
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleCardClick = () => {
    navigate(`/${spaceId}/event/${event.id}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer" onClick={handleCardClick}>
      <div className="relative">
        <img
          src={event.imageUrl}
          alt={event.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3" onClick={(e) => e.stopPropagation()}>
          <Dropdown
            trigger={
              <button className="bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-colors">
                <MoreVertical size={18} className="text-gray-700" />
              </button>
            }
          >
            <DropdownItem icon={<Eye size={16} />}>Manage</DropdownItem>
            <DropdownItem icon={<Calendar size={16} />}>Event Day</DropdownItem>
            <DropdownItem icon={<Eye size={16} />}>Overview</DropdownItem>
            <DropdownItem icon={<Copy size={16} />}>Clone</DropdownItem>
            <DropdownItem icon={<XCircle size={16} />} danger>Cancel</DropdownItem>
            <DropdownItem icon={<Trash2 size={16} />} danger>Trash</DropdownItem>
          </Dropdown>
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[event.status]}`}>
            {event.status}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.name}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar size={16} className="flex-shrink-0" />
            <span>{formatDate(event.startDate)} - {formatDate(event.endDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={16} className="flex-shrink-0" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users size={16} />
              <span className="font-medium">{event.attendeeCount}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-900">
              <DollarSign size={16} />
              <span className="font-semibold">{formatCurrency(event.revenue)}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
