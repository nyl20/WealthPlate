import React from 'react';
import { TrendingUp, User, DollarSign, Home, Activity } from 'lucide-react';

export default function Profile({
}) {
  // Component code here
  return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-400">Coming Soon</h3>
        <p className="text-sm text-gray-400 mt-2">Manage your profile and preferences</p>
      </div>
    </div>
  );
}