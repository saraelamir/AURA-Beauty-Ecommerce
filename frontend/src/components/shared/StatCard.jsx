import React from 'react';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-4">
      <p className="text-sm text-secondary font-medium">{label}</p>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={18} className="text-white"/>
      </div>
    </div>
    <p className="text-3xl font-light text-primary">{value ?? '—'}</p>
  </div>
);

export default StatCard;
