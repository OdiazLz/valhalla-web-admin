import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Users, Activity, CreditCard, Bot } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-valhalla-bg-deep p-4 sm:p-6 md:p-8">
      {/* HEADER Responsivo */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 border-b border-slate-800/50 pb-6 gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-valhalla-bg-card p-3 rounded-xl border border-slate-800">
             <Bot className="w-8 h-8 text-valhalla-cyan" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter">System Overview</h1>
            <p className="text-slate-400 text-sm mt-1">Operator: <span className="text-valhalla-cyan-dim font-mono">{user?.email}</span> [{user?.role}]</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2.5 bg-valhalla-bg-card hover:bg-slate-800 text-slate-300 px-5 py-2.5 rounded-xl border border-slate-800 transition-colors text-sm font-mono uppercase tracking-widest"
        >
          <LogOut className="w-4 h-4 text-red-400" />
          Terminate Session
        </button>
      </header>

      {/* GRID DE TARJETAS Responsivo: 1 col en móvil, 2 en tablet, 3 en desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Tarjeta Miembros */}
        <div className="bg-valhalla-bg-card border border-slate-800/50 p-7 rounded-2xl flex items-center gap-5 shadow-xl relative overflow-hidden group hover:border-valhalla-cyan/20 transition-colors">
          <div className="absolute top-0 right-0 w-20 h-20 bg-valhalla-cyan/5 rounded-full blur-2xl group-hover:bg-valhalla-cyan/10 transition-colors"></div>
          <div className="bg-valhalla-cyan/10 p-4 rounded-xl border border-valhalla-cyan/20 text-valhalla-cyan shadow-neon-cyan"><Users className="w-9 h-9" /></div>
          <div>
            <p className="text-valhalla-cyan-dim text-xs font-mono font-semibold uppercase tracking-widest">Active Units</p>
            <h3 className="text-4xl font-extrabold text-white mt-1.5 tracking-tight">1,248</h3>
          </div>
        </div>

        {/* Tarjeta Activity */}
        <div className="bg-valhalla-bg-card border border-slate-800/50 p-7 rounded-2xl flex items-center gap-5 shadow-xl relative overflow-hidden group hover:border-valhalla-cyan/20 transition-colors">
          <div className="absolute top-0 right-0 w-20 h-20 bg-valhalla-cyan/5 rounded-full blur-2xl group-hover:bg-valhalla-cyan/10 transition-colors"></div>
          <div className="bg-valhalla-cyan/10 p-4 rounded-xl border border-valhalla-cyan/20 text-valhalla-cyan shadow-neon-cyan"><Activity className="w-9 h-9" /></div>
          <div>
            <p className="text-valhalla-cyan-dim text-xs font-mono font-semibold uppercase tracking-widest">Cycle Check-ins (24h)</p>
            <h3 className="text-4xl font-extrabold text-white mt-1.5 tracking-tight">342</h3>
          </div>
        </div>

        {/* Tarjeta Revenue */}
        <div className="bg-valhalla-bg-card border border-slate-800/50 p-7 rounded-2xl flex items-center gap-5 shadow-xl relative overflow-hidden group hover:border-valhalla-cyan/20 transition-colors col-span-1 md:col-span-2 lg:col-span-1">
          <div className="absolute top-0 right-0 w-20 h-20 bg-valhalla-cyan/5 rounded-full blur-2xl group-hover:bg-valhalla-cyan/10 transition-colors"></div>
          <div className="bg-valhalla-cyan/10 p-4 rounded-xl border border-valhalla-cyan/20 text-valhalla-cyan shadow-neon-cyan"><CreditCard className="w-9 h-9" /></div>
          <div>
            <p className="text-valhalla-cyan-dim text-xs font-mono font-semibold uppercase tracking-widest">Revenue Cycle Credits</p>
            <h3 className="text-4xl font-extrabold text-white mt-1.5 tracking-tight">$98,500 <span className="text-2xl text-slate-500">VC</span></h3>
          </div>
        </div>

      </div>
    </div>
  );
};