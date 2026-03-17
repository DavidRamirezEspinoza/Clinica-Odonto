import { useState } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isBefore, startOfDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Clock, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateTimeSlots } from '../utils/mockData';
import { Appointment } from '../types';

interface StepDateTimeProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
  onNext: () => void;
  appointments: Appointment[];
}

const variants = {
  enter: (direction: 'in' | 'out') => ({
    scale: direction === 'in' ? 0.9 : 1.1,
    opacity: 0,
    filter: 'blur(4px)'
  }),
  center: {
    scale: 1,
    opacity: 1,
    filter: 'blur(0px)'
  },
  exit: (direction: 'in' | 'out') => ({
    scale: direction === 'in' ? 1.1 : 0.9,
    opacity: 0,
    filter: 'blur(4px)'
  }),
};

export function StepDateTime({ selectedDate, onSelectDate, selectedTime, onSelectTime, onNext, appointments }: StepDateTimeProps) {
  const [layer, setLayer] = useState<'month' | 'day'>('month');
  const [direction, setDirection] = useState<'in' | 'out'>('in');
  
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
  const today = startOfDay(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth)
  });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const handleDayClick = (day: Date) => {
    onSelectDate(day);
    setDirection('in');
    setLayer('day');
  };

  const handleBackToMonth = () => {
    setDirection('out');
    setLayer('month');
  };

  // Time slots logic
  const dateStr = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '';
  const allSlots = generateTimeSlots();
  const occupiedSlots = appointments
    .filter(app => app.date === dateStr)
    .map(app => app.time);
  const availableSlots = allSlots.filter(slot => !occupiedSlots.includes(slot));

  return (
    <div className="w-full flex flex-col h-full relative min-h-[420px]">
      <AnimatePresence mode="wait" custom={direction}>
        {layer === 'month' ? (
          <motion.div
            key="month"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute inset-0 flex flex-col"
          >
            <div className="mb-6">
              <h2 className="text-3xl font-semibold text-slate-800 tracking-tight">¿Cuándo nos visitas?</h2>
              <p className="text-slate-500 mt-1">Selecciona el día de tu preferencia.</p>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <button onClick={prevMonth} className="w-10 h-10 flex items-center justify-center bg-white/50 hover:bg-white rounded-full transition-all shadow-sm" disabled={isBefore(currentMonth, startOfMonth(today))}>
                  <ChevronLeft size={20} className={isBefore(currentMonth, startOfMonth(today)) ? 'text-slate-300' : 'text-slate-700'} />
                </button>
                <h3 className="text-lg font-medium capitalize text-slate-800">
                  {format(currentMonth, 'MMMM yyyy', { locale: es })}
                </h3>
                <button onClick={nextMonth} className="w-10 h-10 flex items-center justify-center bg-white/50 hover:bg-white rounded-full transition-all shadow-sm">
                  <ChevronRight size={20} className="text-slate-700" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-y-4 gap-x-1 text-center mb-2">
                {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(day => (
                  <div key={day} className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{day}</div>
                ))}
                {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} className="p-2" />
                ))}
                {days.map(day => {
                  const isPast = isBefore(day, today);
                  const isSelected = selectedDate && isSameDay(day, selectedDate);
                  
                  return (
                    <button
                      key={day.toString()}
                      onClick={() => !isPast && handleDayClick(day)}
                      disabled={isPast}
                      className={`
                        relative w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                        ${isPast ? 'text-slate-300 cursor-not-allowed' : 'hover:bg-white hover:shadow-sm hover:scale-110 cursor-pointer'}
                        ${isSelected ? 'text-white hover:scale-100 shadow-lg shadow-teal-500/30' : 'text-slate-700'}
                      `}
                    >
                      <span className="relative z-10">{format(day, 'd')}</span>
                      {isSelected && (
                        <motion.div 
                          layoutId="selected-day"
                          className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-full z-0"
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="day"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute inset-0 flex flex-col"
          >
            <div className="mb-6 flex items-center gap-4">
              <button
                onClick={handleBackToMonth}
                className="w-10 h-10 flex items-center justify-center bg-white/60 text-slate-700 rounded-full hover:bg-white transition-all shadow-sm shrink-0"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h2 className="text-2xl font-semibold text-slate-800 tracking-tight capitalize">
                  {selectedDate ? format(selectedDate, "EEEE, d 'de' MMMM", { locale: es }) : ''}
                </h2>
                <p className="text-slate-500 text-sm">Elige tu horario</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar mb-4">
              {availableSlots.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {availableSlots.map((time, i) => (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      key={time}
                      onClick={() => onSelectTime(time)}
                      className={`
                        py-3 px-4 rounded-2xl text-sm font-medium transition-all flex items-center justify-center gap-2
                        ${selectedTime === time 
                          ? 'bg-gradient-to-tr from-teal-400 to-blue-500 text-white shadow-lg shadow-teal-500/30 scale-[1.02]' 
                          : 'bg-white/60 text-slate-700 hover:bg-white hover:shadow-md hover:scale-[1.02]'}
                      `}
                    >
                      <Clock size={16} className={selectedTime === time ? 'opacity-100' : 'opacity-40'} />
                      {time}
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500 bg-white/40 rounded-3xl">
                  No hay horarios disponibles para esta fecha.
                </div>
              )}
            </div>

            <button
              onClick={onNext}
              disabled={!selectedTime}
              className="w-full h-14 bg-slate-900 text-white rounded-2xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 group mt-auto shrink-0"
            >
              Continuar
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
