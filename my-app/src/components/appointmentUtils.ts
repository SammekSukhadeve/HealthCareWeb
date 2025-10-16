import { Appointment } from './AppointmentsPage';

export const initialAppointments: Appointment[] = [
  {
    id: '1',
    hospitalName: 'City General Hospital',
    doctor: 'Dr. Sarah Johnson',
    date: '2025-08-28',
    time: '10:00 AM',
    status: 'confirmed',
    tokenNumber: 'A-15'
  }
];

export const createNewAppointment = (): Appointment => ({
  id: Date.now().toString(),
  hospitalName: 'Selected Hospital',
  doctor: 'Dr. Available Physician',
  date: '2025-08-30',
  time: '02:00 PM',
  status: 'confirmed' as const,
  tokenNumber: `B-${Math.floor(Math.random() * 50) + 1}`
});