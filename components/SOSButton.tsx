import React, { useState } from 'react';
import { IconAlertTriangle } from './shared/Icons';

const SOSButton: React.FC = () => {
  const [pressed, setPressed] = useState(false);

  const handlePress = () => {
    setPressed(true);
    // In a real app, this would trigger an emergency protocol.
    alert('Emergency Alert Sent!\n\n(This is a demo. No alert was actually sent.)');
    setTimeout(() => setPressed(false), 2000); // Reset after 2 seconds
  };

  return (
    <div className="flex flex-col items-center">
      <p className="text-gray-600 font-medium mb-4 text-center max-w-xs">In an emergency, press the button below for immediate assistance.</p>
      <button
        onClick={handlePress}
        className={`
          w-48 h-48 rounded-full 
          bg-gradient-to-br from-red-500 to-red-600 
          text-white 
          flex flex-col items-center justify-center 
          shadow-2xl shadow-red-500/40 hover:shadow-red-500/60 transition-all duration-300
          active:scale-95
          relative
          overflow-hidden
          animate-pulse-slow
        `}
      >
        <span className={`absolute inset-0 bg-white/30 rounded-full transition-transform duration-500 ease-out ${pressed ? 'scale-150 opacity-0' : 'scale-0 opacity-100'}`} />
        <IconAlertTriangle className="h-14 w-14" />
        <span className="text-4xl font-extrabold tracking-wider mt-1">SOS</span>
      </button>
    </div>
  );
};

// Add custom animation to tailwind config in a real project
const style = document.createElement('style');
style.innerHTML = `
  @keyframes pulse-slow {
    50% {
      transform: scale(1.05);
      box-shadow: 0 0 0 20px rgba(239, 68, 68, 0);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
    }
  }
  .animate-pulse-slow {
    animation: pulse-slow 2.5s infinite;
    box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
  }
`;
document.head.appendChild(style);


export default SOSButton;