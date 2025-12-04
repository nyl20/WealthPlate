import React, { useMemo } from 'react';
import { Trophy, ForkKnifeCrossed, Share } from 'lucide-react';

export default function Leaderboard({
}) {
  // Component code here
  const chartData = [
    { name: 'Jan', value: 200 },
    { name: 'Feb', value: 280 },
    { name: 'Mar', value: 250 },
    { name: 'Apr', value: 310 },
    { name: 'May', value: 220 },
    { name: 'Jun', value: 290 },
  ]
  // Get current month's savings (assuming 'Jun' is the current month based on other pages)
  const currentMonthSavings = chartData.find(d => d.name === 'Jun')?.value || 0;

  const friendsData = [
    { id: '2', name: 'Jenna Smith', amount: 421.50, avatar: 'https://i.pravatar.cc/150?u=2', badge: 'Meal Prep Masters' },
    { id: '3', name: 'Mike Adams', amount: 398.20, avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'Carl Johnson', amount: 355.00, avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'Sara Williams', amount: 320.90, avatar: 'https://i.pravatar.cc/150?u=5' },
    { id: '6', name: 'Emily Chen', amount: 298.45, avatar: 'https://i.pravatar.cc/150?u=6' },
  ];

  // Combine user and friends, then sort
  const leaderboardData = useMemo(() => {
    const userEntry = {
      id: '1',
      name: 'You',
      amount: currentMonthSavings,
      avatar: 'https://picsum.photos/100/100', // Matches header avatar
      isUser: true,
      badge: 'Meal Prep Masters'
    };
    return [...friendsData, userEntry].sort((a, b) => b.amount - a.amount);
  }, [currentMonthSavings]);
  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Trophy className="w-6 h-6 text-emerald-600" />
          {/* <span className="material-icons text-primary text-3xl">leaderboard</span> */}
          <h1 className="font-bold text-xl">Leaderboard</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-gray-100 transition-colors">
          <Share className="w-4 h-4 text-gray-600" />
          {/* <span className="material-icons text-subtext-light dark:text-subtext-dark">share</span> */}
        </button>
      </header>

      {/* Challenges Section */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="font-bold text-lg">Friendly Challenges</h2>
            <p className="text-xs text-gray-500">Compete with friends & save more!</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-full shadow-sm transition-colors">
            <span className="text-base">＋</span>
            <span>Create</span>
          </button>
        </div>
        <div className="flex items-center bg-emerald-50 p-3 rounded-xl border border-emerald-100">
          <div className="flex-shrink-0 bg-white p-2 rounded-full">
            <ForkKnifeCrossed className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex-1 mx-3">
            <p className="font-bold text-sm text-gray-800">Meal Prep Masters</p>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-[10px] font-bold text-gray-500 mt-1">3 days left</p>
          </div>
          <div className="flex -space-x-2">
            <img alt="User 1" className="w-6 h-6 rounded-full object-cover border-2 border-white" src="https://i.pravatar.cc/150?u=2" />
            <img alt="User 2" className="w-6 h-6 rounded-full object-cover border-2 border-white" src="https://i.pravatar.cc/150?u=3" />
            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600 border-2 border-white">+2</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
        <button className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-t from-emerald-500 to-teal-400 rounded-full shadow-sm whitespace-nowrap">Overall Savings</button>
        <button className="px-4 py-2 text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-full whitespace-nowrap transition-colors">Meal Prep</button>
        <button className="px-4 py-2 text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-full whitespace-nowrap transition-colors">Vaping/Smoking</button>
        <button className="px-4 py-2 text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-full whitespace-nowrap transition-colors">Alcohol</button>
      </div>

      {/* Leaderboard List */}
      <div className="bg-white rounded-3xl p-6 shadow-sm flex flex-col border border-gray-100">
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="font-bold text-lg">Top Savers - This Month</h3>
          <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700">View All</button>
        </div>

        <div className="flex flex-col space-y-3">
          {leaderboardData.map((user, index) => (
            <div
              key={user.id}
              className={`flex items-center p-3 rounded-xl transition-all duration-300 ${user.isUser
                ? 'bg-green-50 dark:bg-green-900/20 border-2 border-primary scale-[1.02] shadow-sm'
                : 'hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent'
                }`}
            >
              <span className={`text-lg font-bold w-8 text-center ${user.isUser ? 'text-primary' : 'text-subtext-light dark:text-subtext-dark'}`}>
                {index + 1}
              </span>
              <img alt={user.name} className="w-10 h-10 rounded-full object-cover mx-3 border border-gray-100 dark:border-gray-700" src={user.avatar} />
              <div className="flex-1">
                <p className={`font-bold text-sm ${user.isUser ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  {user.name}
                </p>
                {user.badge && (
                  <div className="flex items-center text-xs text-subtext-light dark:text-subtext-dark mt-0.5">
                    <ForkKnifeCrossed className="w-3 h-3 mr-1 text-emerald-600" />
                    {/* <span className="material-icons text-primary text-[14px] mr-1">emoji_events</span> */}
                    <span className="font-medium">{user.badge}</span>
                  </div>
                )}
              </div>
              <div className="text-right">
                <p className={`font-bold text-base ${user.isUser ? 'text-primary' : 'text-gray-900 dark:text-gray-100'}`}>
                  ${user.amount.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}