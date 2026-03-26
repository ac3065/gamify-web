import React from 'react';

const MobileMenu = ({ isOpen, onClose }) => {
  const sports = [
    { name: 'Cricket', icon: '🏏', count: 45 },
    { name: 'Football', icon: '⚽', count: 128 },
    { name: 'Tennis', icon: '🎾', count: 32 },
    { name: 'Basketball', icon: '🏀', count: 18 },
    { name: 'Horse Racing', icon: '🏇', count: 12 },
    { name: 'Kabaddi', icon: '🤼', count: 8 },
    { name: 'Casino', icon: '🎰', count: 50 },
    { name: 'Virtual Sports', icon: '🎮', count: 24 },
  ];

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 z-50 lg:hidden"
        onClick={onClose}
      />
      
      <div className="fixed top-0 left-0 bottom-0 w-80 bg-primary-darker z-50 lg:hidden transform transition-transform duration-300 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent-yellow rounded-md flex items-center justify-center font-bold text-primary-dark">
                RB
              </div>
              <span className="text-xl font-bold text-accent-yellow">ReddyBook</span>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mb-4">
            <input
              type="text"
              placeholder="Search events..."
              className="w-full px-4 py-2 bg-primary-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-yellow transition-colors"
            />
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">All Sports</h3>
            <div className="space-y-1">
              {sports.map((sport, index) => (
                <button
                  key={index}
                  onClick={onClose}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-primary-dark transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{sport.icon}</span>
                    <span className="text-sm font-medium text-gray-200">{sport.name}</span>
                  </div>
                  <span className="text-xs bg-gray-800 px-2 py-1 rounded-full text-gray-400">
                    {sport.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-4">
            <button className="w-full px-4 py-3 bg-accent-yellow text-primary-dark font-semibold rounded-lg hover:bg-yellow-500 transition-colors mb-2">
              Login
            </button>
            <button className="w-full px-4 py-3 bg-accent-green text-white font-semibold rounded-lg hover:bg-green-600 transition-colors">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
