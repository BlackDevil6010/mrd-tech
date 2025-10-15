import React from 'react';
import { Vital, Medication, AdherenceStatus } from '../types';
import VitalCard from './VitalCard';
import SOSButton from './SOSButton';
import { IconPill, IconBell, IconHeartbeat } from './shared/Icons';

interface DashboardProps {
  vitals: Vital[];
  medications: Medication[];
}

const Dashboard: React.FC<DashboardProps> = ({ vitals, medications }) => {
  const latestVitals = vitals[vitals.length - 1];
  const nextMedication = medications.find(m => m.status === AdherenceStatus.Upcoming);

  return (
    <div className="space-y-8 pb-24 animate-fade-in">
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Today's Vitals</h2>
        <div className="grid grid-cols-2 gap-4">
          <VitalCard
            label="Blood Pressure"
            value={`${latestVitals.systolic}/${latestVitals.diastolic}`}
            unit="mmHg"
            icon={<IconHeartbeat className="w-7 h-7" />}
            color="from-cyan-400 to-blue-500"
          />
          <VitalCard
            label="Heart Rate"
            value={latestVitals.heartRate.toString()}
            unit="BPM"
            icon={<IconHeartbeat className="w-7 h-7" />}
            color="from-pink-500 to-orange-400"
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Medication Reminder</h2>
        {nextMedication ? (
          <div className="bg-gradient-to-br from-teal-400 to-emerald-500 text-white p-5 rounded-2xl shadow-lg shadow-teal-500/30 flex items-center gap-5">
            <div className="bg-white/20 p-3 rounded-full">
              <IconPill className="h-8 w-8" />
            </div>
            <div>
              <p className="font-bold text-xl">{nextMedication.name} ({nextMedication.dose})</p>
              <p className="font-semibold text-base opacity-90">Next up at {nextMedication.schedule}</p>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 p-5 rounded-2xl text-center shadow-sm">
             <div className="bg-gray-100 p-4 rounded-full inline-block mb-3">
                <IconBell className="h-8 w-8 text-gray-400" />
            </div>
            <p className="font-bold text-lg text-gray-800">All Done!</p>
            <p className="text-gray-500">You've logged all medications for today.</p>
          </div>
        )}
      </section>

      <section className="pt-4">
        <SOSButton />
      </section>
    </div>
  );
};

export default Dashboard;