import React, { useState, useMemo } from 'react';
import { TabMenu } from '../components/ui';
import { EventCard } from '../components/EventCard';
import { events } from '../data/mockData';
import { EventStatus } from '../types';

export const HomeScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const tabs = [
    { id: 'running', label: 'Running', count: events.filter(e => e.status === 'running').length },
    { id: 'live', label: 'Live', count: events.filter(e => e.status === 'live').length },
    { id: 'draft', label: 'Drafts', count: events.filter(e => e.status === 'draft').length },
    { id: 'past', label: 'Past', count: events.filter(e => e.status === 'past').length },
    { id: 'cancelled', label: 'Cancelled', count: events.filter(e => e.status === 'cancelled').length },
    { id: 'all', label: 'All', count: events.filter(e => e.status !== 'trash').length },
    { id: 'trash', label: 'Trash', count: events.filter(e => e.status === 'trash').length }
  ];

  const filteredEvents = useMemo(() => {
    if (activeTab === 'all') {
      return events.filter(e => e.status !== 'trash');
    }
    return events.filter(e => e.status === activeTab as EventStatus);
  }, [activeTab]);

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 pt-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Events</h1>
          <TabMenu tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
        {filteredEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Events Found</h3>
            <p className="text-gray-600 mb-6">
              {activeTab === 'all'
                ? 'Get started by creating your first event'
                : `No ${activeTab} events available`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
