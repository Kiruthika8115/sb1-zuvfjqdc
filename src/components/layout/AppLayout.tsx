import React from 'react';
import { Outlet } from 'react-router-dom';
import { MainNavigation } from './MainNavigation';
import { LeftSidebar } from './LeftSidebar';

export const AppLayout: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <MainNavigation />
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
