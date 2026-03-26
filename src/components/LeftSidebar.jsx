import React from 'react';

const LeftSidebar = ({ className = '' }) => {
  const sports = [
    { name: 'Cricket', icon: '🏏' },
    { name: 'Football', icon: '⚽' },
    { name: 'Tennis', icon: '🎾' },
    { name: 'Sports Book', icon: '🛡️' },
    { name: 'Matka', icon: '🎯' },
    { name: 'Cricket Fight', icon: '🏏' },
    { name: 'Casino', icon: '🎰' },
    { name: 'Evolution', icon: '🎲' },
    { name: 'FIFA CUP WINNER', icon: '🏆' },
    { name: 'WINNER CUP', icon: '🏆' },
    { name: 'ELECTION', icon: '🗳️' },
    { name: 'Kabaddi', icon: '🤼' },
    { name: 'Esports', icon: '🎮' },
    { name: 'Mixed Martial Arts', icon: '🥊' },
  ];

  return (
    <aside
      className={`hidden h-full min-h-0 w-64 shrink-0 overflow-y-auto overscroll-contain scroll-smooth border-r border-gray-300 bg-[rgb(235,231,231)] lg:flex lg:flex-col lg:sticky lg:top-0 ${className}`}
    >
      
      <div>
        {sports.map((sport, index) => (
          <div
            key={index}
            className="flex items-center justify-between px-3 py-2 border-b border-gray-300 hover:bg-[#ddd4cc] transition-colors cursor-pointer"
          >
            {/* LEFT */}
            <div className="flex items-center gap-3 relative w-full">

              {/* vertical line */}
              <span className="absolute left-0 top-0 h-full w-[2px] bg-gray-300"></span>

              {/* icon */}
              <span className="ml-3 text-lg">{sport.icon}</span>

              {/* text */}
              <span className="text-[14px] font-medium text-red-800">
                {sport.name}
              </span>
            </div>

            {/* dropdown arrow */}
            <span className="text-gray-500 text-xs pr-1">▾</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default LeftSidebar;