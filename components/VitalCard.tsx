import React from 'react';

interface VitalCardProps {
  label: string;
  value: string;
  unit: string;
  color: string;
  icon: React.ReactNode;
}

const VitalCard: React.FC<VitalCardProps> = ({ label, value, unit, color, icon }) => {
  return (
    <div className={`p-4 rounded-2xl shadow-lg text-white bg-gradient-to-br ${color} flex flex-col justify-between h-40 relative overflow-hidden`}>
      <div className="flex items-start justify-between">
        <p className="text-base font-bold">{label}</p>
        <div className="opacity-80">{icon}</div>
      </div>
      <div className="text-right">
        <span className="text-5xl font-extrabold tracking-tight -mb-1">{value}</span>
        <span className="text-lg font-semibold opacity-90 ml-1">{unit}</span>
      </div>
    </div>
  );
};

export default VitalCard;