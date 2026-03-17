import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowLeft, AlertCircle } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export function AdminLogin({ onLogin, onBack }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Contraseña simulada para el prototipo
    if (password === 'admin123') {
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Volver al inicio</span>
        </button>

        <div className="glass-card rounded-[2rem] p-8 sm:p-10 relative overflow-hidden">
          <div className="w-16 h-16 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-teal-500/30">
            <Lock size={32} className="text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">Panel Admin</h2>
          <p className="text-slate-500 mb-8">Ingresa la contraseña para gestionar las citas.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 ml-1">Contraseña</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  className={`block w-full px-4 py-4 bg-white/60 border-0 rounded-2xl focus:ring-2 transition-all shadow-sm text-slate-800 placeholder:text-slate-400 ${error ? 'focus:ring-red-500 ring-2 ring-red-400' : 'focus:ring-teal-500'}`}
                  placeholder="••••••••"
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm mt-2 flex items-center gap-1 ml-1">
                  <AlertCircle size={14} />
                  Contraseña incorrecta (Usa: admin123)
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-14 bg-slate-900 text-white rounded-2xl font-medium hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2"
            >
              Ingresar
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
