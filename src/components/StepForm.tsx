import { User, Phone, ChevronLeft, CheckCircle2 } from 'lucide-react';

interface StepFormProps {
  patientName: string;
  patientPhone: string;
  onUpdateDetails: (name: string, phone: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}

export function StepForm({ patientName, patientPhone, onUpdateDetails, onConfirm, onBack }: StepFormProps) {
  const isValid = patientName.trim().length > 2 && patientPhone.trim().length > 6;

  return (
    <div className="w-full flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-slate-800 tracking-tight">Último paso</h2>
        <p className="text-slate-500 mt-1">Ingresa tus datos para confirmar.</p>
      </div>

      <div className="flex-1 space-y-5">
        <div className="group">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 ml-1">Nombre completo</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User size={20} className="text-slate-400 group-focus-within:text-teal-500 transition-colors" />
            </div>
            <input
              type="text"
              value={patientName}
              onChange={(e) => onUpdateDetails(e.target.value, patientPhone)}
              className="block w-full pl-12 pr-4 py-4 bg-white/60 border-0 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all shadow-sm text-slate-800 placeholder:text-slate-400"
              placeholder="Ej. María García"
            />
          </div>
        </div>

        <div className="group">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 ml-1">Teléfono</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Phone size={20} className="text-slate-400 group-focus-within:text-teal-500 transition-colors" />
            </div>
            <input
              type="tel"
              value={patientPhone}
              onChange={(e) => onUpdateDetails(patientName, e.target.value)}
              className="block w-full pl-12 pr-4 py-4 bg-white/60 border-0 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all shadow-sm text-slate-800 placeholder:text-slate-400"
              placeholder="Ej. 555-123-4567"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <button
          onClick={onBack}
          className="w-16 h-14 flex items-center justify-center bg-white/60 text-slate-700 rounded-2xl hover:bg-white transition-all shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={onConfirm}
          disabled={!isValid}
          className="flex-1 h-14 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-2xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-teal-500/25 transition-all flex items-center justify-center gap-2"
        >
          Confirmar Cita
          <CheckCircle2 size={18} />
        </button>
      </div>
    </div>
  );
}
