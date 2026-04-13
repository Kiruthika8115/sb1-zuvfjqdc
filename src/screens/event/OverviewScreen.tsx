import React from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign, TrendingUp, BarChart3 } from 'lucide-react';
import { Card } from '../../components/ui';
import { events } from '../../data/mockData';

export const OverviewScreen: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const event = events.find(e => e.id === eventId);

  if (!event) return <div className="p-8">Event not found</div>;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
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

  const stats = [
    {
      label: 'Total Registrations',
      value: event.attendeeCount.toString(),
      icon: <Users size={24} />,
      trend: '+12%',
      color: 'text-[#4757f2]',
      bgColor: 'bg-[#4757f2]/10'
    },
    {
      label: 'Total Revenue',
      value: formatCurrency(event.revenue),
      icon: <DollarSign size={24} />,
      trend: '+8%',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Conversion Rate',
      value: '68%',
      icon: <TrendingUp size={24} />,
      trend: '+5%',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Check-ins',
      value: Math.floor(event.attendeeCount * 0.85).toString(),
      icon: <BarChart3 size={24} />,
      trend: '+15%',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="h-full p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Overview of your event performance and key metrics</p>
        </div>

        <Card className="p-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">Event Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Calendar className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-500">Event Dates</p>
                  <p className="text-base text-gray-900 mt-1">
                    {formatDate(event.startDate)} - {formatDate(event.endDate)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-500">Location</p>
                  <p className="text-base text-gray-900 mt-1">{event.location}</p>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm font-medium text-gray-500 mb-2">Description</p>
              <p className="text-base text-gray-700">{event.description}</p>
            </div>
          </div>
        </Card>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <div className={stat.color}>{stat.icon}</div>
                  </div>
                  <span className="text-sm font-medium text-green-600">{stat.trend}</span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                <div className="w-2 h-2 rounded-full bg-[#4757f2] mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New registration received</p>
                  <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                <div className="w-2 h-2 rounded-full bg-green-600 mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Event published successfully</p>
                  <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                <div className="w-2 h-2 rounded-full bg-blue-600 mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Email campaign sent</p>
                  <p className="text-xs text-gray-500 mt-1">3 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-600 mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Speaker added to agenda</p>
                  <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-[#4757f2] hover:bg-[#4757f2]/5 transition-colors">
                <p className="text-sm font-medium text-gray-900">Send Event Reminder</p>
                <p className="text-xs text-gray-500 mt-1">Notify attendees about upcoming event</p>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-[#4757f2] hover:bg-[#4757f2]/5 transition-colors">
                <p className="text-sm font-medium text-gray-900">Export Attendee List</p>
                <p className="text-xs text-gray-500 mt-1">Download complete attendee information</p>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-[#4757f2] hover:bg-[#4757f2]/5 transition-colors">
                <p className="text-sm font-medium text-gray-900">View Analytics</p>
                <p className="text-xs text-gray-500 mt-1">Detailed insights and reports</p>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-[#4757f2] hover:bg-[#4757f2]/5 transition-colors">
                <p className="text-sm font-medium text-gray-900">Manage Check-ins</p>
                <p className="text-xs text-gray-500 mt-1">Configure event day check-in settings</p>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
