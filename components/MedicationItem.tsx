import React from 'react';
import { Medication, AdherenceStatus } from '../types';
import { IconPill, IconCheck, IconX, IconUndo } from './shared/Icons';

interface MedicationItemProps {
  medication: Medication;
  onToggle: (id: string, newStatus: AdherenceStatus) => void;
}

const MedicationItem: React.FC<MedicationItemProps> = ({ medication, onToggle }) => {
  const { id, name, dose, schedule, status } = medication;

  const getStatusStyles = () => {
    switch (status) {
      case AdherenceStatus.Taken:
        return {
          container: 'bg-emerald-50 border-emerald-200',
          iconContainer: 'bg-emerald-100',
          text: 'text-emerald-800',
          icon: <IconCheck className="h-7 w-7 text-emerald-600" />
        };
      case AdherenceStatus.Missed:
        return {
          container: 'bg-red-50 border-red-200',
          iconContainer: 'bg-red-100',
          text: 'text-red-800',
          icon: <IconX className="h-7 w-7 text-red-600" />
        };
      default:
        return {
          container: 'bg-white border-gray-200',
          iconContainer: 'bg-gray-100',
          text: 'text-gray-800',
          icon: <IconPill className="h-7 w-7 text-gray-600" />
        };
    }
  };

  const styles = getStatusStyles();

  return (
    <div className={`p-4 rounded-2xl shadow-sm border flex items-center justify-between transition-all duration-300 ${styles.container}`}>
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-full ${styles.iconContainer}`}>
            {styles.icon}
        </div>
        <div>
          <p className={`font-bold text-lg ${styles.text}`}>{name}</p>
          <p className={`text-base text-gray-500`}>{dose} - {schedule}</p>
        </div>
      </div>
      <div className="flex space-x-2">
        {status === AdherenceStatus.Upcoming && (
            <>
                <button 
                    onClick={() => onToggle(id, AdherenceStatus.Taken)}
                    className="w-12 h-12 flex items-center justify-center bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-all transform active:scale-90 shadow-lg shadow-emerald-500/30"
                    aria-label={`Mark ${name} as taken`}
                    >
                    <IconCheck className="h-6 w-6" />
                </button>
                <button 
                    onClick={() => onToggle(id, AdherenceStatus.Missed)}
                    className="w-12 h-12 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-600 transition-all transform active:scale-90 shadow-lg shadow-red-500/30"
                    aria-label={`Mark ${name} as missed`}
                    >
                    <IconX className="h-6 w-6" />
                </button>
            </>
        )}
        {status !== AdherenceStatus.Upcoming && (
             <button 
                onClick={() => onToggle(id, AdherenceStatus.Upcoming)}
                className="w-12 h-12 flex items-center justify-center bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 transition-all transform active:scale-90"
                aria-label={`Undo status for ${name}`}
                >
                <IconUndo className="h-5 w-5" />
            </button>
        )}
      </div>
    </div>
  );
};

export default MedicationItem;