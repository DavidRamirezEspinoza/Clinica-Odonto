import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { CheckCircle2, Calendar as CalendarIcon, User } from 'lucide-react';
import { motion } from 'motion/react';

interface StepConfirmationProps {
  date: Date;
  time: string;
  patientName: string;
  onReset: () => void;
}

export function StepConfirmation({ date, time, patientName, onReset }: StepConfirmationProps) {
  return (
    <div className="w-full flex flex-col items-center text-center py-6">
      <motion.div 
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 15, stiffness: 200 }}
        className="w-24 h-24 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-full flex items-center justify-center shadow-xl shadow-teal-500/30 mb-8"
      >
        <CheckCircle2 size={48} className="text-white" />
      </motion.div>
      
      <h2 className="text-4xl font-bold text-slate-800 mb-3 tracking-tight">¡Todo listo!</h2>
      <p className="text-slate-500 mb-10 text-lg">Tu sonrisa está en buenas manos.</p>

      <div className="w-full bg-white/60 backdrop-blur-md rounded-3xl p-6 mb-10 space-y-5 shadow-sm border border-white/50">
        <div className="flex items-center gap-4 text-slate-700">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
            <User size={24} />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Paciente</p>
            <p className="font-medium text-lg">{patientName}</p>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="flex items-center gap-4 text-slate-700">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <CalendarIcon size={24} />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fecha y Hora</p>
            <p className="font-medium text-lg capitalize">
              {format(date, "d MMM", { locale: es })} • {time} hrs
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full py-4 px-6 bg-slate-100 text-slate-700 rounded-2xl font-medium hover:bg-slate-200 transition-all"
      >
        Agendar otra cita
      </button>
    </div>
  );
}
