
import React from 'react';
import { TrendingUp, DollarSign, Home, Activity } from 'lucide-react';

export default function Dining({
  potentialSavings,
  transactions,
  diningInTotal
}) {
  // Component code here
  return (
    <div className="space-y-6">
      {/* Comparison Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Eating In vs. Out</h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-emerald-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Home className="w-5 h-5 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-900">Dining In</span>
            </div>
            <div className="text-3xl font-bold text-emerald-700">${diningInTotal.toFixed(2)}</div>
            <div className="text-xs text-emerald-600 mt-1">
              {transactions.filter(t => t.type === 'dining-in').length} transactions
            </div>
          </div>

          <div className="bg-orange-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-900">Eating Out</span>
            </div>
            <div className="text-3xl font-bold text-orange-700">${eatingOutTotal.toFixed(2)}</div>
            <div className="text-xs text-orange-600 mt-1">
              {transactions.filter(t => t.type === 'eating-out').length} transactions
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-100 to-orange-100 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Potential Savings</span>
            <span className="text-2xl font-bold text-gray-900">${potentialSavings.toFixed(2)}</span>
          </div>
          <div className="text-xs text-gray-600">
            If you cooked instead of eating out, you could save approximately 65% on dining expenses
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl p-6 text-white">
        <h4 className="text-lg font-bold mb-3">💡 Smart Insights</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>You eat out most frequently on weekends. Meal prepping Sunday could save $120/month.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>Coffee purchases average $8.50 per visit. A home espresso setup pays for itself in 4 months.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>Your grocery spending is 45% below the national average for your demographic.</span>
          </li>
        </ul>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Recent Transactions</h3>
          <button
            onClick={() => setShowTransactionModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${transaction.type === 'dining-in' ? 'bg-emerald-100' :
                transaction.type === 'eating-out' ? 'bg-orange-100' : 'bg-blue-100'
                }`}>
                {transaction.type === 'dining-in' ? (
                  <Home className={`w-6 h-6 text-emerald-600`} />
                ) : transaction.type === 'eating-out' ? (
                  <CreditCard className={`w-6 h-6 text-orange-600`} />
                ) : (
                  <Activity className={`w-6 h-6 text-blue-600`} />
                )}
              </div>

              <div className="flex-1">
                <div className="font-semibold text-gray-900">{transaction.name}</div>
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <span>{transaction.date}</span>
                  <span>•</span>
                  <span>{transaction.source}</span>
                  {transaction.splitBill && (
                    <>
                      <span>•</span>
                      <span className="text-emerald-600">Split bill</span>
                    </>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="font-bold text-gray-900">${transaction.amount.toFixed(2)}</div>
                {transaction.splitBill && (
                  <div className="text-xs text-gray-500 line-through">${transaction.originalAmount.toFixed(2)}</div>
                )}
              </div>

              <button
                onClick={() => {
                  setEditingTransaction(transaction);
                  setShowTransactionModal(true);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Edit2 className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
