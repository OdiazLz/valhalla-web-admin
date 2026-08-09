import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Users, Activity, CreditCard } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Panel de Control</h1>
          <p className="text-slate-400 text-sm">Bienvenido de nuevo, {user?.first_name} ({user?.role})</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 px-4 py-2 rounded-xl border border-slate-800 transition-colors text-sm"
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-4">
          <div className="bg-blue-500/10 p-3 rounded-xl text-blue-500"><Users className="w-8 h-8" /></div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase">Miembros Activos</p>
            <h3 className="text-2xl font-bold text-white mt-1">124</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-4">
          <div className="bg-green-500/10 p-3 rounded-xl text-green-500"><Activity className="w-8 h-8" /></div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase">Check-ins Hoy</p>
            <h3 className="text-2xl font-bold text-white mt-1">45</h3>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-4">
          <div className="bg-yellow-500/10 p-3 rounded-xl text-yellow-500"><CreditCard className="w-8 h-8" /></div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase">Ingresos del Mes</p>
            <h3 className="text-2xl font-bold text-white mt-1">$45,200 MXN</h3>
          </div>
        </div>
      </div>
    </div>
  );
};