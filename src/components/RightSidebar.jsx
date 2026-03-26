import React from 'react';

const RightSidebar = ({ className = '' }) => {
  return (
    <aside className={`w-80 bg-primary-darker border-l border-gray-800 h-[calc(100vh-120px)] overflow-y-auto scrollbar-hide ${className}`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Bet Slip</h3>
          <button className="text-xs text-gray-400 hover:text-accent-yellow transition-colors">
            Clear All
          </button>
        </div>

        <div className="flex items-center justify-center h-64 border-2 border-dashed border-gray-700 rounded-lg">
          <div className="text-center">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-gray-400 text-sm mb-1">No bets selected</p>
            <p className="text-gray-500 text-xs">Click on odds to add bets</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-primary-dark rounded-lg border border-gray-800">
          <h4 className="text-sm font-semibold text-gray-400 uppercase mb-3">Quick Stats</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300">Total Bets Today</span>
              <span className="text-sm font-bold text-accent-yellow">0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300">Active Bets</span>
              <span className="text-sm font-bold text-accent-green">0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300">Balance</span>
              <span className="text-sm font-bold text-white">₹0.00</span>
            </div>
          </div>
        </div>

        <button className="w-full mt-4 px-4 py-3 bg-accent-yellow text-primary-dark font-bold rounded-lg hover:bg-yellow-500 transition-colors">
          Place Bet
        </button>
      </div>
    </aside>
  );
};

export default RightSidebar;
