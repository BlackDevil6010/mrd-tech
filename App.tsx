import React, { useState, useMemo, useEffect } from 'react';
import { Tab, Vital, Medication, AdherenceStatus, User } from './types';
import Dashboard from './components/Dashboard';
import MedicationTracker from './components/MedicationTracker';
import VitalsHistory from './components/VitalsHistory';
import CaregiverView from './components/CaregiverView';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import Welcome from './components/Welcome';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authScreen, setAuthScreen] = useState<'welcome' | 'login' | 'register'>('welcome');
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);
  
  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    const storedUser = localStorage.getItem('elderCareUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const [medications, setMedications] = useState<Medication[]>([
    { id: 'med1', name: 'Lisinopril', dose: '10mg', schedule: '8:00 AM', status: AdherenceStatus.Upcoming },
    { id: 'med2', name: 'Metformin', dose: '500mg', schedule: '9:00 AM', status: AdherenceStatus.Upcoming },
    { id: 'med3', name: 'Amlodipine', dose: '5mg', schedule: '8:00 PM', status: AdherenceStatus.Upcoming },
  ]);

  const mockVitalsData: Vital[] = useMemo(() => {
    const data: Vital[] = [];
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - 6);
    for (let i = 0; i < 7; i++) {
        const date = new Date(baseDate);
        date.setDate(date.getDate() + i);
        const day = date.toLocaleString('en-US', { weekday: 'short' });
        
        data.push({
            day: day,
            date: date.toISOString(),
            systolic: 120 + Math.floor(Math.random() * 15) - 5,
            diastolic: 80 + Math.floor(Math.random() * 10) - 5,
            heartRate: 65 + Math.floor(Math.random() * 10) - 5
        });
    }
    return data;
  }, []);

  const handleMedicationToggle = (id: string, newStatus: AdherenceStatus) => {
    setMedications(prevMeds =>
      prevMeds.map(med =>
        med.id === id ? { ...med, status: newStatus } : med
      )
    );
  };

  const handleLogout = () => {
    localStorage.removeItem('elderCareUser');
    setUser(null);
    setAuthScreen('welcome');
    setActiveTab(Tab.Home);
  };

  const handleAuthSuccess = (loggedInUser: User) => {
    localStorage.setItem('elderCareUser', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };
  
  const renderAppContent = () => {
    switch (activeTab) {
      case Tab.Home:
        return <Dashboard vitals={mockVitalsData} medications={medications} />;
      case Tab.Meds:
        return <MedicationTracker medications={medications} onToggle={handleMedicationToggle} />;
      case Tab.History:
        return <VitalsHistory vitals={mockVitalsData} />;
      case Tab.Caregiver:
        return <CaregiverView />;
      default:
        return <Dashboard vitals={mockVitalsData} medications={medications} />;
    }
  };

  const renderScreen = () => {
    if (user) {
      return (
        <div className="flex flex-col h-full w-full">
          <Header user={user} onLogout={handleLogout} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
            {renderAppContent()}
          </main>
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      );
    }

    switch (authScreen) {
        case 'login':
        case 'register':
            return <Auth mode={authScreen} onAuthSuccess={handleAuthSuccess} onBack={() => setAuthScreen('welcome')} />;
        case 'welcome':
        default:
            return <Welcome onNavigate={setAuthScreen} />;
    }
  }

  return (
    <div className="flex justify-center items-start min-h-screen font-sans bg-gray-50">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl flex flex-col h-screen overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;