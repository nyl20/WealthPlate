import React from 'react';
import { TrendingUp, CreditCard, Trophy, User, DollarSign, Home, Activity } from 'lucide-react';

export default function Dashboard({
  activeTab,
  setActiveTab
}) {
  // Component code here
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-around">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'dashboard' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs font-medium">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('eating')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'eating' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
        >
          <CreditCard className="w-6 h-6" />
          <span className="text-xs font-medium">Spending</span>
        </button>

        <button
          onClick={() => setActiveTab('projections')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'projections' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
        >
          <TrendingUp className="w-6 h-6" />
          <span className="text-xs font-medium">Future</span>
        </button>

        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'leaderboard' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
        >
          <Trophy className="w-6 h-6" />
          <span className="text-xs font-medium">Compete</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'profile' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
        >
          <User className="w-6 h-6" />
          <span className="text-xs font-medium">Profile</span>
        </button>
      </div>
    </div>

  );
}