import React from 'react';
import { IconHeartbeat } from './shared/Icons';

interface WelcomeProps {
    onNavigate: (screen: 'login' | 'register') => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-between h-full bg-gradient-to-br from-cyan-500 to-blue-600 p-8 text-center text-white">
      <div className="w-full flex-1 flex flex-col justify-center items-center">
        <div className="bg-white/20 p-6 rounded-full mb-6 backdrop-blur-lg shadow-lg">
          <IconHeartbeat className="h-20 w-20 text-white" />
        </div>
        <h1 className="text-4xl font-bold mb-2 drop-shadow-md">ElderCare Connect</h1>
        <p className="text-lg opacity-90">Your partner in health and wellness.</p>
      </div>
      
      <div className="w-full max-w-xs space-y-4">
        <button
          onClick={() => onNavigate('login')}
          className="w-full bg-white text-blue-600 font-bold py-3.5 px-4 rounded-xl text-lg hover:bg-gray-100 transition-all duration-200 shadow-xl transform hover:scale-105"
        >
          Login
        </button>
        <button
          onClick={() => onNavigate('register')}
          className="w-full bg-white/20 backdrop-blur-lg text-white font-bold py-3.5 px-4 rounded-xl text-lg hover:bg-white/30 transition-all duration-200 shadow-lg transform hover:scale-105"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default Welcome;