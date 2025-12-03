import React, { useEffect, useRef } from 'react';
import { TrendingUp, DollarSign, Home, Activity } from 'lucide-react';

export default function Dashboard({
  monthlyData,
  months,
  selectedMonth,
  setSelectedMonth,
  potentialSavings,
  currentMonthSpending,
  diningInTotal,
  gymVisits
}) {
  const containerRef = useRef(null);
  const barRefs = useRef([]);

  // Scroll the chart to make the selectedMonth bar visible/centered
  useEffect(() => {
    const container = containerRef.current;
    const bar = barRefs.current[selectedMonth];
    if (!container || !bar) return;

    const barLeft = bar.offsetLeft;
    const barWidth = bar.offsetWidth;
    const containerWidth = container.clientWidth;
    const targetScrollLeft = Math.max(0, barLeft - (containerWidth - barWidth) / 2);

    container.scrollTo({ left: targetScrollLeft, behavior: 'smooth' });
  }, [selectedMonth, monthlyData]);
  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg opacity-90">Monthly Food Savings</h2>
            <p className="text-xs opacity-75">vs. eating out every meal</p>
          </div>
        </div>
        <div className="text-5xl font-bold mb-2">${potentialSavings.toFixed(2)}</div>
        <div className="flex items-center gap-2 text-sm">
          <TrendingUp className="w-4 h-4" />
          <span>+12% from last month</span>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Spending Trends</h3>
            <p className="text-sm text-gray-500">Last 12 months</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">${monthlyData[selectedMonth]}</div>
            <div className="text-xs text-gray-500">{months[selectedMonth]} 2024</div>
          </div>
        </div>

        {/* Make the chart horizontally scrollable on small screens: outer container handles overflow, inner flex uses nowrap and each bar has a min-width */}
        <div className="relative -mx-2 px-2">
          {/* left/right fade indicators */}
          <div className="scroll-fade-left hidden sm:block" />
          <div className="scroll-fade-right hidden sm:block" />

          <div className="overflow-x-auto no-scrollbar" ref={containerRef}>
            <div className="flex items-end h-48 gap-2" style={{ minWidth: 'max-content' }}>
              {Array.isArray(monthlyData) && monthlyData.length > 0 ? (
                (() => {
                  const maxAmount = Math.max(...monthlyData, 1);
                  return monthlyData.map((amount, idx) => {
                    const heightPercent = (amount / maxAmount) * 100;
                    return (
                      <div
                        key={idx}
                        ref={(el) => (barRefs.current[idx] = el)}
                        className="flex flex-col items-center gap-2 cursor-pointer h-full min-w-[56px]"
                        onClick={() => setSelectedMonth(idx)}
                      >
                        {/* Make a container that fills the available height so % heights for the bar work */}
                        <div className="flex-1 flex items-end w-full">
                          <div
                            className={`w-full rounded-t-lg transition-all origin-bottom relative group overflow-hidden bg-gradient-to-t ${idx === selectedMonth ? 'from-emerald-500 to-teal-400' : 'from-emerald-200 to-emerald-300 hover:from-emerald-300 hover:to-emerald-400'}`}
                            style={{ height: `${heightPercent}%`, transitionDelay: `${idx * 40}ms` }}
                          >
                            {/* Tooltip on hover */}
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              ${amount}
                            </div>
                          </div>
                        </div>
                        <span className={`text-xs ${idx === selectedMonth ? 'text-emerald-600 font-semibold' : 'text-gray-400'}`}>
                          {months[idx]}
                        </span>
                      </div>
                    );
                  });
                })()
              ) : (
                <div className="flex-1 text-center text-sm text-gray-400">No monthly data available</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Avg Daily Spend</div>
          <div className="text-3xl font-bold text-gray-900">${(currentMonthSpending / 20).toFixed(2)}</div>
          <div className="flex items-center gap-1 mt-2">
            <Home className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-gray-600">from transactions</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Meals Prepped</div>
          <div className="text-3xl font-bold text-gray-900">23</div>
          <div className="flex items-center gap-1 mt-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-gray-600">this week</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Gym Visits</div>
          <div className="text-3xl font-bold text-gray-900">{gymVisits * 4}</div>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-gray-600">this month</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="text-sm text-gray-500 mb-1">Grocery Budget</div>
          <div className="text-3xl font-bold text-gray-900">68%</div>
          <div className="text-xs text-gray-600 mt-2">${diningInTotal.toFixed(0)} of $600</div>
        </div>
      </div>
    </div>
  );
}