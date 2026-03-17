/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StepDateTime } from './components/StepDateTime';
import { StepForm } from './components/StepForm';
import { StepConfirmation } from './components/StepConfirmation';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { initialAppointments } from './utils/mockData';
import { Appointment } from './types';
import { format } from 'date-fns';
import { Sparkles, MapPin, Phone, Lock } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'client' | 'login' | 'admin'>('client');
  const [step, setStep] = useState(1);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  
  // Booking state
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');

  const handleConfirm = () => {
    if (selectedDate && selectedTime && patientName && patientPhone) {
      const newAppointment: Appointment = {
        id: Math.random().toString(36).substring(7),
        date: format(selectedDate, 'yyyy-MM-dd'),
        time: selectedTime,
        patientName,
        patientPhone,
      };
      setAppointments([...appointments, newAppointment]);
      setStep(3);
    }
  };

  const handleReset = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setPatientName('');
    setPatientPhone('');
    setStep(1);
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(appointments.filter(app => app.id !== id));
  };

  // Progress bar
  const progress = ((step - 1) / 2) * 100;

  if (view === 'login') {
    return <AdminLogin onLogin={() => setView('admin')} onBack={() => setView('client')} />;
  }

  if (view === 'admin') {
    return (
      <AdminDashboard 
        appointments={appointments} 
        onDelete={handleDeleteAppointment} 
        onLogout={() => setView('client')} 
      />
    );
  }

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        
        {/* Left Branding */}
        <div className="space-y-8 lg:pr-8 py-8 flex flex-col h-full justify-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80 text-teal-700 text-sm font-medium shadow-sm"
            >
              <Sparkles size={16} />
              <span>Clínica Odontológica Premium</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-8 text-5xl lg:text-7xl font-light tracking-tight text-slate-900 leading-[1.1]"
            >
              Tu sonrisa,<br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                nuestra obra de arte.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 text-lg text-slate-600 max-w-md font-light leading-relaxed"
            >
              Experimenta la odontología del futuro. Reserva tu cita en segundos y déjanos cuidar de ti con la tecnología más avanzada.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 text-slate-600 text-sm font-medium pt-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm border border-white">
                  <MapPin size={20} className="text-teal-600" />
                </div>
                <span>Av. Principal 123<br/>Ciudad, CP 1000</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm border border-white">
                  <Phone size={20} className="text-teal-600" />
                </div>
                <span>+1 234 567 8900<br/>Lunes a Sábado</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-auto pt-12"
          >
            <button 
              onClick={() => setView('login')} 
              className="text-slate-400 hover:text-teal-600 text-sm flex items-center gap-2 transition-colors group"
            >
              <Lock size={14} className="group-hover:scale-110 transition-transform" />
              <span>Acceso Administrativo</span>
            </button>
          </motion.div>
        </div>

        {/* Right Booking Widget */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative w-full max-w-md mx-auto lg:ml-auto"
        >
          <div className="glass-card rounded-[2.5rem] p-6 sm:p-10 relative overflow-hidden">
            {/* Progress Indicator */}
            {step < 3 && (
              <div className="mb-10">
                <div className="flex justify-between text-xs font-bold text-slate-400 mb-3 uppercase tracking-widest">
                  <span className={step >= 1 ? 'text-teal-600' : ''}>Fecha y Hora</span>
                  <span className={step >= 2 ? 'text-teal-600' : ''}>Datos</span>
                  <span className={step >= 3 ? 'text-teal-600' : ''}>Confirmación</span>
                </div>
                <div className="h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-teal-400 to-blue-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </div>
              </div>
            )}

            <div className="relative min-h-[420px] flex flex-col">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col"
                  >
                    <StepDateTime 
                      selectedDate={selectedDate} 
                      onSelectDate={setSelectedDate} 
                      selectedTime={selectedTime}
                      onSelectTime={setSelectedTime}
                      onNext={() => setStep(2)} 
                      appointments={appointments}
                    />
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col"
                  >
                    <StepForm 
                      patientName={patientName}
                      patientPhone={patientPhone}
                      onUpdateDetails={(name, phone) => {
                        setPatientName(name);
                        setPatientPhone(phone);
                      }}
                      onConfirm={handleConfirm}
                      onBack={() => setStep(1)}
                    />
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, type: "spring" }}
                    className="flex-1 flex flex-col justify-center"
                  >
                    <StepConfirmation 
                      date={selectedDate!}
                      time={selectedTime!}
                      patientName={patientName}
                      onReset={handleReset}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
