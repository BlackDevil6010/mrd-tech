export enum Tab {
  Home = 'Home',
  Meds = 'Meds',
  History = 'History',
  Caregiver = 'Caregiver',
}

export interface Vital {
  day: string;
  date: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
}

export enum AdherenceStatus {
    Taken = 'Taken',
    Missed = 'Missed',
    Upcoming = 'Upcoming',
}

export interface Medication {
    id: string;
    name: string;
    dose: string;
    schedule: string;
    status: AdherenceStatus;
}

export interface User {
    name: string;
    email: string;
}