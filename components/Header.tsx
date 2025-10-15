import React from 'react';
import { IconHeartbeat, IconLogout } from './shared/Icons';
import { User } from '../types';

interface HeaderProps {
  user?: User | null;
  onLogout?: () => void;
}


const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white/70 backdrop-blur-lg border-b border-gray-200 p-4 sticky top-0 z-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-full shadow-lg shadow-cyan-500/30">
                <IconHeartbeat className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">
                ElderCare
            </h1>
        </div>
        {user && (
            <div className="flex items-center gap-3">
                <div className="text-right">
                    <span className="text-sm text-gray-500">Welcome back,</span>
                    <p className="font-bold text-gray-800 -mt-1">{user.name}</p>
                </div>
                <button
                    onClick={onLogout}
                    className="p-2.5 bg-gray-100 rounded-full text-gray-600 hover:bg-red-100 hover:text-red-500 transition-all duration-200 transform hover:scale-110"
                    aria-label="Logout"
                >
                    <IconLogout className="h-5 w-5" />
                </button>
            </div>
        )}
      </div>
    </header>
  );
};

export default Header;