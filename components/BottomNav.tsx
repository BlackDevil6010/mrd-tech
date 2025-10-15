import React from 'react';
import { Tab } from '../types';
import { IconHome, IconPill, IconChart, IconUsers } from './shared/Icons';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavItem: React.FC<{
  tab: Tab;
  activeTab: Tab;
  onClick: (tab: Tab) => void;
  icon: React.ReactNode;
  label: string;
}> = ({ tab, activeTab, onClick, icon, label }) => {
  const isActive = activeTab === tab;
  
  return (
    <button
      onClick={() => onClick(tab)}
      className={`flex flex-col items-center justify-center w-full pt-3 pb-2 transition-all duration-300 ease-in-out relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-lg`}
      aria-current={isActive ? 'page' : undefined}
    >
      <div
        className={`absolute inset-x-3 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-500/40 transform transition-all duration-300 ease-out -z-10 ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
      />
      <div className={`transition-colors ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-blue-500'}`}>
        {icon}
      </div>
      <span className={`text-xs font-bold mt-1 transition-colors ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-blue-500'}`}>{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const iconClasses = "h-7 w-7";

  return (
    <nav className="bg-white/70 backdrop-blur-lg border-t border-gray-200 shadow-t-2xl sticky bottom-0 z-20 pb-safe">
      <div className="flex justify-around max-w-md mx-auto">
        <NavItem
          tab={Tab.Home}
          activeTab={activeTab}
          onClick={setActiveTab}
          icon={<IconHome className={iconClasses} />}
          label="Home"
        />
        <NavItem
          tab={Tab.Meds}
          activeTab={activeTab}
          onClick={setActiveTab}
          icon={<IconPill className={iconClasses} />}
          label="Meds"
        />
        <NavItem
          tab={Tab.History}
          activeTab={activeTab}
          onClick={setActiveTab}
          icon={<IconChart className={iconClasses} />}
          label="History"
        />
        <NavItem
          tab={Tab.Caregiver}
          activeTab={activeTab}
          onClick={setActiveTab}
          icon={<IconUsers className={iconClasses} />}
          label="Caregiver"
        />
      </div>
    </nav>
  );
};

export default BottomNav;