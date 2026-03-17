import { motion } from 'motion/react';
import { Appointment } from '../types';
import { LogOut, Trash2, Calendar, Users, Clock, Sparkles } from 'lucide-react';
import { format, parseISO, isToday, isTomorrow } from 'date-fns';
import { es } from 'date-fns/locale';

interface AdminDashboardProps {
  appointments: Appointment[];
  onDelete: (id: string) => void;
  onLogout: () => void;
}

export function AdminDashboard({ appointments, onDelete, onLogout }: AdminDashboardProps) {
  // Ordenar citas por fecha y hora
  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  const todayAppointments = sortedAppointments.filter(app => isToday(parseISO(app.date)));
  const tomorrowAppointments = sortedAppointments.filter(app => isTomorrow(parseISO(app.date)));
  const futureAppointments = sortedAppointments.filter(app => !isToday(parseISO(app.date)) && !isTomorrow(parseISO(app.date)));

  const renderAppointmentList = (list: Appointment[], title: string) => {
    if (list.length === 0) return null;

    return (
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-slate-700 mb-4 px-2">{title}</h3>
        <div className="space-y-3">
          {list.map((app, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={app.id}
              className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-lg">{app.patientName}</h4>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {format(parseISO(app.date), "d MMM yyyy", { locale: es })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {app.time} hrs
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {app.patientPhone}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('¿Estás seguro de cancelar esta cita?')) {
                    onDelete(app.id);
                  }
                }}
                className="w-full sm:w-auto px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 size={16} />
                <span className="sm:hidden">Cancelar cita</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen mesh-bg font-sans pb-12">
      {/* Header */}
      <header className="bg-white/60 backdrop-blur-md border-b border-white/50 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight leading-tight">Panel Admin</h1>
              <p className="text-xs font-medium text-slate-500">Clínica Odontológica</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium transition-colors px-4 py-2 rounded-xl hover:bg-slate-100/50"
          >
            <span className="hidden sm:inline">Cerrar sesión</span>
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 mt-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-6 flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <Calendar size={28} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Citas</p>
              <p className="text-3xl font-bold text-slate-800">{appointments.length}</p>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-3xl p-6 flex items-center gap-4">
            <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600">
              <Clock size={28} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Para Hoy</p>
              <p className="text-3xl font-bold text-slate-800">{todayAppointments.length}</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-3xl p-6 flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <Users size={28} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Pacientes</p>
              <p className="text-3xl font-bold text-slate-800">{new Set(appointments.map(a => a.patientPhone)).size}</p>
            </div>
          </motion.div>
        </div>

        {/* Lists */}
        <div className="glass-card rounded-[2.5rem] p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 tracking-tight">Agenda de Citas</h2>
          
          {appointments.length === 0 ? (
            <div className="text-center py-16 text-slate-500 bg-white/40 rounded-3xl border border-white/50">
              <Calendar size={48} className="mx-auto mb-4 opacity-20" />
              <p className="text-lg">No hay citas programadas.</p>
            </div>
          ) : (
            <>
              {renderAppointmentList(todayAppointments, "Hoy")}
              {renderAppointmentList(tomorrowAppointments, "Mañana")}
              {renderAppointmentList(futureAppointments, "Próximas")}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
