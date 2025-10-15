import React from 'react';
import { Medication, AdherenceStatus } from '../types';
import MedicationItem from './MedicationItem';

interface MedicationTrackerProps {
  medications: Medication[];
  onToggle: (id: string, newStatus: AdherenceStatus) => void;
}

const MedicationTracker: React.FC<MedicationTrackerProps> = ({ medications, onToggle }) => {
  return (
    <div className="space-y-4 pb-24 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Today's Medications</h2>
      {medications.length > 0 ? (
        medications
            .sort((a,b) => a.schedule.localeCompare(b.schedule))
            .map(med => <MedicationItem key={med.id} medication={med} onToggle={onToggle} />)
      ) : (
        <p className="text-gray-500 text-center py-8">No medications scheduled for today.</p>
      )}
    </div>
  );
};

export default MedicationTracker;