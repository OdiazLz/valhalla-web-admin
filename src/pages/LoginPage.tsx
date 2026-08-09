import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Lock, Mail, AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ error, setError ] = useState('');
    const [ isSubmitting, setIsSubmitting ] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);
        
        try {
            await login(email, password);
            navigate('/dashboard');
        }catch(err: any){
            setError(err.message || 'An error occurred during login');
        }finally{
            setIsSubmitting(false);
        }
    }
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <div className="max-w-md w-full bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-2xl">
            <div className="flex flex-col items-center mb-8">
            <div className="bg-yellow-500/10 p-4 rounded-full border border-yellow-500/20 mb-3">
                <Dumbbell className="w-10 h-10 text-yellow-500" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-wider">VALHALLA</h1>
            <p className="text-slate-400 text-sm mt-1">Gym Management System Admin</p>
            </div>

            {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
            </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Correo Electrónico</label>
                <div className="relative">
                <Mail className="w-5 h-5 text-slate-500 absolute left-3.5 top-3" />
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@valhalla.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-slate-200 focus:outline-none focus:border-yellow-500 transition-colors"
                />
                </div>
            </div>

            <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Contraseña</label>
                <div className="relative">
                <Lock className="w-5 h-5 text-slate-500 absolute left-3.5 top-3" />
                <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-slate-200 focus:outline-none focus:border-yellow-500 transition-colors"
                />
                </div>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold py-3 rounded-xl transition-all shadow-lg shadow-yellow-500/10 disabled:opacity-50"
            >
                {isSubmitting ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>
            </form>
        </div>
        </div>
  );
};