import React, { useState } from 'react';
import { Home, CreditCard, Activity, Plus, Edit2, Calendar } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import FutureProjections from './components/FutureProjections';
import Navigation from './components/Navigation';
import { monthlyData, initialTransactions, months } from './data/mockData';
import { calculateDiningInTotal, calculateEatingOutTotal, calculatePotentialSavings } from './utils/calculations';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState(initialTransactions);

  // Calculations
  const diningInTotal = calculateDiningInTotal(transactions);
  const eatingOutTotal = calculateEatingOutTotal(transactions);
  const potentialSavings = calculatePotentialSavings(eatingOutTotal);

  const [selectedMonth, setSelectedMonth] = useState(10); // October
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const currentMonthSpending = transactions.reduce((sum, t) => sum + t.amount, 0);
  const gymVisits = transactions.filter(t => t.type === 'fitness').length;

  const EatingInVsOut = () => (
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
            <div className="text-xl sm:text-2xl font-bold text-emerald-700">${diningInTotal.toFixed(2)}</div>
            <div className="text-xs text-emerald-600 mt-1">
              {transactions.filter(t => t.type === 'dining-in').length} transactions
            </div>
          </div>

          <div className="bg-orange-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-900">Eating Out</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-700">${eatingOutTotal.toFixed(2)}</div>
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
            <div key={transaction.id} className="p-3 sm:p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${transaction.type === 'dining-in' ? 'bg-emerald-100' :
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

                  <div className="min-w-0">
                    <div className="font-semibold text-gray-900 truncate leading-tight">{transaction.name}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                  <div className="font-bold text-lg sm:text-xl text-gray-900">${transaction.amount.toFixed(2)}</div>
                </div>
              </div>

              <div className="mt-1 text-xs text-gray-500 flex items-center gap-2">
                <span className="truncate">{transaction.date}</span>
                <span className="hidden sm:inline">•</span>
                <span className="truncate">{transaction.source}</span>
                {transaction.splitBill && (
                  <>
                    <span className="hidden sm:inline">•</span>
                    <span className="text-emerald-600">Split bill</span>
                    <span className="text-xs text-gray-500 line-through">${transaction.originalAmount.toFixed(2)}</span>
                  </>
                )}
                <button
                  onClick={() => {
                    setEditingTransaction(transaction);
                    setShowTransactionModal(true);
                  }}
                  className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const TransactionModal = () => {
    const [formData, setFormData] = useState(editingTransaction || {
      name: '',
      amount: '',
      type: 'eating-out',
      source: 'Chase Card',
      splitBill: false,
      originalAmount: ''
    });

    const handleSubmit = () => {
      if (!formData.name || !formData.amount) return;

      if (editingTransaction) {
        setTransactions(transactions.map(t => {
          if (t.id !== editingTransaction.id) return t;

          // Parse numeric fields but fall back to existing values when invalid
          const parsedAmount = parseFloat(formData.amount);
          const newAmount = Number.isFinite(parsedAmount) ? parsedAmount : t.amount;

          let newOriginal = null;
          if (formData.splitBill) {
            const parsedOriginal = parseFloat(formData.originalAmount);
            newOriginal = Number.isFinite(parsedOriginal) ? parsedOriginal : (t.originalAmount || null);
          }

          return {
            ...t,
            ...formData,
            id: t.id,
            date: t.date,
            amount: newAmount,
            originalAmount: newOriginal
          };
        }));
      } else {
        const newTransaction = {
          ...formData,
          id: Date.now(),
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          amount: parseFloat(formData.amount),
          originalAmount: formData.splitBill ? parseFloat(formData.originalAmount) : null
        };
        setTransactions([newTransaction, ...transactions]);
      }
      setShowTransactionModal(false);
      setEditingTransaction(null);
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-3xl p-6 max-w-md w-full">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="dining-in">Dining In</option>
                <option value="eating-out">Eating Out</option>
                <option value="fitness">Fitness</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Source</label>
              <select
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Chase Card">Chase Card</option>
                <option value="Venmo">Venmo</option>
                <option value="Apple Pay">Apple Pay</option>
                <option value="Cash">Cash</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="splitBill"
                checked={formData.splitBill}
                onChange={(e) => setFormData({ ...formData, splitBill: e.target.checked })}
                className="w-5 h-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <label htmlFor="splitBill" className="text-sm font-medium text-gray-700">Split Bill</label>
            </div>

            {formData.splitBill && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Original Amount</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.originalAmount}
                  onChange={(e) => setFormData({ ...formData, originalAmount: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => {
                  setShowTransactionModal(false);
                  setEditingTransaction(null);
                }}
                className="flex-1 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition-colors"
              >
                {editingTransaction ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">🍽️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">WealthPlate</h1>
              <p className="text-xs text-gray-500">Smart nutrition finance tracker</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">November 2025</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6 pb-20">
        {activeTab === 'dashboard' ? (
          <Dashboard
            monthlyData={monthlyData}
            months={months}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            potentialSavings={potentialSavings}
            currentMonthSpending={currentMonthSpending}
            diningInTotal={diningInTotal}
            gymVisits={gymVisits}
          />
        ) : (activeTab === 'leaderboard' ? (
          <Leaderboard />
        ) : (activeTab === 'projections' ? (
          <FutureProjections potentialSavings={potentialSavings} />
        )
          : (
            <EatingInVsOut />
          )))}
      </div>

      {/* Bottom Navigation */}
      <div className={"mt-14"} >
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>


      {showTransactionModal && <TransactionModal />}
    </div>
  );
}

export default App;
