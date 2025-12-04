import React from 'react';
// import { TrendingUp, DollarSign, Home, Activity } from 'lucide-react';
import { useState } from 'react';

// Modal for eating updates
export default function Eating({
  editingTransaction,
  setEditingTransaction,
  setShowTransactionModal,
  transactions,
  setTransactions
}) {
  // Component code here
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
      setTransactions(transactions.map(t =>
        t.id === editingTransaction.id ? { ...formData, id: t.id, date: t.date } : t
      ));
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
}