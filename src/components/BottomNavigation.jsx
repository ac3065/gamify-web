import React, { useState } from 'react';

const BottomNavigation = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'inplay', label: 'In-Play', icon: '🔴' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'mybets', label: 'My Bets', icon: '📊' },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 bg-primary-darker border-t border-gray-800 z-40 ${className}`}>
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition-colors ${
              activeTab === item.id
                ? 'text-accent-yellow bg-primary-dark'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span className="text-xl mb-1">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
