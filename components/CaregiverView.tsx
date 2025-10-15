import React from 'react';
import { IconUsers } from './shared/Icons';

const CaregiverView: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full text-gray-500 p-8">
      <div className="bg-gray-100 p-6 rounded-full mb-6">
        <IconUsers className="h-20 w-20 text-gray-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">Caregiver Portal</h2>
      <p className="mt-2 max-w-sm text-base">
        This feature is coming soon. You'll be able to connect with family or healthcare providers to share your progress and receive support.
      </p>
    </div>
  );
};

export default CaregiverView;