import { Appointment } from '../types';
import { format, addDays } from 'date-fns';

const today = new Date();
const tomorrow = addDays(today, 1);

export const initialAppointments: Appointment[] = [
  {
    id: '1',
    date: format(today, 'yyyy-MM-dd'),
    time: '10:00',
    patientName: 'Juan Pérez',
    patientPhone: '555-1234',
  },
  {
    id: '2',
    date: format(today, 'yyyy-MM-dd'),
    time: '11:30',
    patientName: 'Ana Gómez',
    patientPhone: '555-5678',
  },
  {
    id: '3',
    date: format(tomorrow, 'yyyy-MM-dd'),
    time: '09:00',
    patientName: 'Carlos López',
    patientPhone: '555-9012',
  },
];

export const generateTimeSlots = () => {
  const slots = [];
  for (let i = 9; i <= 17; i++) {
    slots.push(`${i.toString().padStart(2, '0')}:00`);
    slots.push(`${i.toString().padStart(2, '0')}:30`);
  }
  return slots;
};
