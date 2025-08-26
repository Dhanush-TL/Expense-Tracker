import React from 'react';
import BottomNavigation from './bottom-navigation';

interface MobileLayoutProps {
  children: React.ReactNode;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children }) => {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-800 min-h-screen shadow-xl relative">
      {/* Status Bar Simulation */}
      <div className="bg-primary-500 h-6 flex items-center justify-between px-4 text-white text-xs">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <i className="fas fa-signal"></i>
          <i className="fas fa-wifi"></i>
          <i className="fas fa-battery-three-quarters"></i>
        </span>
      </div>

      {/* Main Content */}
      <main className="pb-20" data-testid="main-content">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default MobileLayout;
