import React from 'react';
import { Link, useLocation } from 'wouter';

const BottomNavigation: React.FC = () => {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const navItems = [
    {
      path: '/',
      icon: 'fas fa-home',
      label: 'Home',
      testId: 'nav-home',
    },
    {
      path: '/add-expense',
      icon: 'fas fa-plus-circle',
      label: 'Add',
      testId: 'nav-add-expense',
    },
    {
      path: '/profile',
      icon: 'fas fa-user',
      label: 'Profile',
      testId: 'nav-profile',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700" data-testid="bottom-navigation">
      <div className="flex justify-around py-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex flex-col items-center py-2 px-4 transition-colors ${
              isActive(item.path)
                ? 'text-primary-500'
                : 'text-gray-400 dark:text-gray-500 hover:text-primary-500'
            }`}
            data-testid={item.testId}
          >
            <i className={`${item.icon} text-xl mb-1`}></i>
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
