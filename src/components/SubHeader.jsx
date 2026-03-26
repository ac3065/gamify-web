import React from 'react';

const SubHeader = () => {
  const categories = [
    { name: 'HOME',     icon: '🏠' },
    { name: 'IN-PLAY',  icon: '🔴' },
    { name: 'CRICKET',  icon: '🏏' },
    { name: 'FOOTBALL', icon: '⚽' },
    { name: 'TENNIS',   icon: '🎾' },
    { name: 'SPORTS',   icon: '🏆' },
    { name: 'MATKA',    icon: '🎯' },
  ];

  return (
    <>
      {/* ── TICKER STRIP — shows on BOTH mobile and desktop ── */}
      <div className="bg-black text-white flex items-center py-2 overflow-hidden border-y border-gray-800">
        {/* POPULAR badge — fixed left */}
        <div className="flex-shrink-0 px-3 flex items-center border-r border-gray-700 mr-2">
          <div className="w-8 h-8 rounded-full border-2 border-red-600 flex items-center justify-center text-[8px] font-bold text-red-600 leading-tight text-center">
            POPU<br/>LAR
          </div>
        </div>

        {/* Scrolling ticker */}
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex items-center gap-4 animate-marquee">
            <span className="bg-red-700 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer flex-shrink-0">
              New Zealand V South Africa
            </span>
            <span className="bg-red-700 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer flex-shrink-0">
              Uchiyama V Da Added
            </span>
            <span className="bg-red-700 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer flex-shrink-0">
              New Zealand V South Africa
            </span>
            <span className="bg-red-700 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer flex-shrink-0">
              Uchiyama V Da Added
            </span>
          </div>
        </div>
      </div>

      {/* ── CATEGORY ICONS — shows on BOTH mobile and desktop ── */}
      <div className="bg-white border-b border-gray-300">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-2 px-2 py-2 min-w-max">
            {categories.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center min-w-[56px] cursor-pointer hover:opacity-70 transition-opacity"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-[10px] font-medium text-gray-700 mt-0.5">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SubHeader;