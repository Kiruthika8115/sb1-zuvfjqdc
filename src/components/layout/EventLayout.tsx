import React from 'react';
import { Outlet } from 'react-router-dom';
import { EventNavigation } from './EventNavigation';
import { EventLeftSidebar } from './EventLeftSidebar';

export const EventLayout: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <EventNavigation />
      <div className="flex flex-1 overflow-hidden">
        <EventLeftSidebar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
