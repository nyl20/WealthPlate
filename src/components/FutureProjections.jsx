import React from 'react';
import { TrendingUp, DollarSign, Home, Activity } from 'lucide-react';

export default function FutureProjections({
  potentialSavings,
}) {
  // Component code here
  const currentSavings = potentialSavings;
  const projections = [
    { months: 3, amount: currentSavings * 3, goal: 'New Kitchen Appliances' },
    { months: 6, amount: currentSavings * 6, goal: 'Weekend Getaway' },
    { months: 12, amount: currentSavings * 12, goal: 'Emergency Fund Boost' },
    { months: 24, amount: currentSavings * 24, goal: 'Down Payment Savings' },
  ];
  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg opacity-90">Your Financial Future</h2>
            <p className="text-xs opacity-75">Based on current habits</p>
          </div>
        </div>
        <div className="text-5xl font-bold mb-2">${(currentSavings * 12).toFixed(0)}</div>
        <div className="text-sm opacity-90">Projected annual savings from smart eating choices</div>
      </div>

      {/* Timeline Projections */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Savings Timeline</h3>

        <div className="space-y-4">
          {projections.map((projection, idx) => (
            <div key={idx} className="relative">
              {/* Timeline connector */}
              {idx !== projections.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-8 bg-gray-200" />
              )}

              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {projection.months}m
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-gray-900">{projection.goal}</span>
                    <span className="text-xl font-bold text-emerald-600">${projection.amount.toFixed(0)}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Save ${currentSavings.toFixed(0)}/month by cooking at home
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min((3 / projection.months) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-6 text-white">
        <h4 className="text-lg font-bold mb-3">🎯 Action Steps to Maximize Savings</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="mt-1">1.</span>
            <span>Meal prep on Sundays for the entire week</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">2.</span>
            <span>Set a monthly dining out budget of $150</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">3.</span>
            <span>Pack lunch 4 days a week</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">4.</span>
            <span>Brew coffee at home instead of café visits</span>
          </li>
        </ul>
      </div>

      {/* Investment Comparison */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">What Your Savings Could Become</h3>

        <div className="space-y-3">
          <div className="p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">High-Yield Savings (4.5% APY)</span>
              <span className="font-bold text-blue-700">${((currentSavings * 12) * 1.045).toFixed(0)}</span>
            </div>
            <div className="text-xs text-gray-600">After 1 year</div>
          </div>

          <div className="p-4 bg-purple-50 rounded-xl">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Index Fund (8% avg return)</span>
              <span className="font-bold text-purple-700">${((currentSavings * 12) * 1.08).toFixed(0)}</span>
            </div>
            <div className="text-xs text-gray-600">After 1 year (estimated)</div>
          </div>
        </div>
      </div>
    </div>
  );
}