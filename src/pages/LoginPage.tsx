import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Mail, Sun, Moon, Eye, EyeOff, Dumbbell } from 'lucide-react';

export const LoginPage: React.FC = () => {
  // Estados para el formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Usar el contexto global del tema
  const { isDark, toggleTheme } = useTheme();

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-[100dvh] w-full flex flex-col lg:flex-row font-sans select-none overflow-hidden transition-colors duration-300 relative ${
        isDark ? 'bg-[#0f172a] text-white' : 'bg-[#F1F5F9] text-slate-900'
      }`}
    >
      {/* ================= BOTÓN DE CAMBIO DE TEMA (ESQUINA SUPERIOR DERECHA) ================= */}
      <button
        type="button"
        onClick={toggleTheme}
        className={`absolute top-5 right-5 z-50 p-3 flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 shadow-lg cursor-pointer rounded-xl ${
          isDark
            ? 'bg-[#1e293b] text-orange-400 hover:bg-[#334155]'
            : 'bg-white text-slate-700 hover:bg-slate-100'
        }`}
        title="Cambiar Tema"
      >
        {isDark ? (
          <>
            <Sun className="w-4 h-4 text-orange-400" />
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-slate-700" />
          </>
        )}
      </button>

      {/* ================= SECCIÓN IZQUIERDA: COVER CON LUZ AMBIENTAL ================= */}
      <div
        className={`hidden lg:flex lg:w-1/2 relative overflow-hidden transition-colors duration-300 ${
          isDark ? 'bg-[#0f172a]' : 'bg-slate-200'
        }`}
      >
        {/* Imagen base */}
        <img
          src="/assets/covers/cover.avif"
          alt="Valhalla Gym Cover"
          className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-300 ${
            isDark ? 'opacity-75' : 'opacity-90'
          }`}
        />

        {/* Luz naranja tenue ambiental */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(249, 115, 22, 0.4) 0%, rgba(30, 64, 175, 0.2) 50%, transparent 80%)',
          }}
        />

        {/* Overlay mejorado para legibilidad del texto */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.70) 100%)',
          }}
        />

        {/* Texto sobre la imagen */}
        <div className="absolute bottom-16 left-16 z-20">
          <h2
            className={`text-6xl font-black tracking-tighter leading-[0.95] uppercase ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            UNLEASH
            <br />
            THE{' '}
            <span className="text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.6)]">
              POWER
            </span>
          </h2>
          <p
            className={`mt-4 max-w-md text-xs sm:text-sm font-mono tracking-wide ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            Valhalla Gym Management System v1.0. AI-Driven Performance Tracking.
          </p>
        </div>
      </div>

      {/* ================= SECCIÓN DERECHA: FORMULARIO GLASSMORPHISM ================= */}
      <div
        className={`w-full lg:w-1/2 flex items-center justify-center lg:justify-center p-6 sm:p-10 relative transition-colors duration-300 login-mobile-panel ${
          isDark ? 'bg-[#0f172a]' : 'bg-slate-100'
        }`}
      >
        {/* Luz ambiental en modo oscuro */}
        {isDark && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 80% 20%, rgba(249, 115, 22, 0.08) 0%, transparent 40%)',
            }}
          />
        )}
        
        {/* Luz ambiental en modo claro */}
        {!isDark && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 80% 20%, rgba(30, 64, 175, 0.08) 0%, transparent 40%)',
            }}
          />
        )}
        
        {/* TARJETA DEL FORMULARIO */}
        <div
          className={`w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[500px] rounded-2xl p-6 sm:p-8 lg:p-10 relative z-10 backdrop-blur-xl transition-all duration-300 animate-fade-in`}
        >
          {/* EMBLEMA MÓVIL - Solo visible en pantallas < 1024px */}
          <div className="lg:hidden flex flex-col items-center mb-6">
            <div
              className="w-[68px] h-[68px] rounded-full flex items-center justify-center relative login-mobile-emblem"
              style={{
                background: 'linear-gradient(145deg, #182334, #101827)',
                border: '1px solid rgba(249, 115, 22, 0.30)',
                boxShadow: '0 8px 28px rgba(0,0,0,0.25), 0 0 18px rgba(249,115,22,0.07)',
              }}
            >
              <Dumbbell 
                className="w-[32px] h-[32px] text-[#f97316]" 
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>
          
          {/* TÍTULO ENCABEZADO */}
          <div className="text-left mb-8">
            <h1
              className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-[0.2em] uppercase leading-none ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Welcome{' '}
              <span
                className={isDark ? 'text-orange-500' : 'text-orange-600'}
                style={
                  isDark
                    ? { textShadow: '0 0 12px rgba(249, 115, 22, 0.8)' }
                    : {}
                }
              >
                BACK
              </span>
            </h1>
            <p
              className={`text-[11px] sm:text-[12px] font-mono tracking-[0.15em] mt-3 uppercase ${
                isDark ? 'text-orange-500/60' : 'text-slate-500'
              }`}
            >
              Valhalla System Access
            </p>
          </div>

          {/* ALERTA DE ERROR */}
          {error && (
            <div className="mb-6 p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-400 text-xs font-mono">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* FORMULARIO DE ENTRADA */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* USERNAME */}
            <div className="space-y-2">
              <label
                className={`block text-[12px] font-mono font-bold tracking-[0.1em] uppercase ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Email Address
              </label>
              <div className="relative group">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@valhalla.com"
                  className={`w-full px-4 pl-11 py-3.5 text-sm font-mono transition-all duration-200 outline-none rounded-xl ${
                    isDark
                      ? 'text-slate-100 placeholder-slate-600'
                      : 'text-slate-900 placeholder-slate-400'
                  }`}
                  style={
                    isDark
                      ? {
                          backgroundColor: '#1e293b',
                          border: '1px solid #334155',
                        }
                      : {
                          backgroundColor: '#f8fafc',
                          border: '1px solid #cbd5e1',
                        }
                  }
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f97316';
                    e.target.style.boxShadow = '0 0 0 3px rgba(249, 115, 22, 0.10)';
                    e.target.style.outline = 'none';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = isDark ? '#334155' : '#cbd5e1';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {/* Icono de correo */}
                <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-opacity duration-200 ${
                  email ? 'opacity-100' : 'opacity-30'
                }`}>
                  <Mail className={`w-4 h-4 ${isDark ? 'text-orange-500/50' : 'text-orange-600/50'}`} />
                </div>
              </div>
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <label
                className={`block text-[12px] font-mono font-bold tracking-[0.1em] uppercase ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="•••••••••••••"
                  className={`w-full px-4 pl-5 pr-12 py-3.5 text-sm font-mono transition-all duration-200 outline-none rounded-xl ${
                    isDark
                      ? 'text-slate-100 placeholder-slate-600'
                      : 'text-slate-900 placeholder-slate-400'
                  }`}
                  style={
                    isDark
                      ? {
                          backgroundColor: '#1e293b',
                          border: '1px solid #334155',
                        }
                      : {
                          backgroundColor: '#f8fafc',
                          border: '1px solid #cbd5e1',
                        }
                  }
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f97316';
                    e.target.style.boxShadow = '0 0 0 3px rgba(249, 115, 22, 0.10)';
                    e.target.style.outline = 'none';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = isDark ? '#334155' : '#cbd5e1';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {/* Botón mostrar/ocultar contraseña */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    isDark 
                      ? 'text-slate-400 hover:text-orange-400 hover:bg-orange-400/10' 
                      : 'text-slate-500 hover:text-orange-600 hover:bg-orange-600/10'
                  }`}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* REMEMBER ME & FORGOT PASSWORD */}
            <div
              className={`flex items-center justify-between text-[11px] sm:text-[12px] font-mono pt-1 uppercase ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-200">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className={`w-4 h-4 rounded cursor-pointer transition-all duration-200 ${
                    isDark
                      ? 'bg-[#1e293b] border-[#334155] text-orange-500 accent-orange-500 hover:border-orange-500'
                      : 'bg-slate-100 border-slate-300 text-orange-600 accent-orange-600 hover:border-orange-600'
                  }`}
                />
                <span className="cursor-pointer">Remember Me</span>
              </label>

              <a
                href="#forgot"
                onClick={(e) => e.preventDefault()}
                className={`hover:underline transition-all duration-200 ${
                  isDark
                    ? 'text-orange-500 hover:text-[#ff8a32] hover:opacity-90'
                    : 'text-orange-600 hover:text-[#ff8a32] hover:opacity-90'
                }`}
              >
                Forgot Password?
              </a>
            </div>

            {/* BOTÓN LOG IN */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 font-black py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-[0.2em] text-xs sm:text-[13px] font-mono cursor-pointer"
              style={
                isDark
                  ? {
                      background: 'linear-gradient(90deg, #c94f00 0%, #e65c00 50%, #d95700 100%)',
                      color: '#ffffff',
                      boxShadow: '0 0 22px rgba(249, 115, 22, 0.28)',
                    }
                  : {
                      background: 'linear-gradient(90deg, #c94f00 0%, #e65c00 50%, #d95700 100%)',
                      color: '#ffffff',
                      boxShadow: '0 0 22px rgba(249, 115, 22, 0.28)',
                    }
              }
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(90deg, #e65c00 0%, #f97316 50%, #e65c00 100%)';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 106, 0, 0.22)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(90deg, #c94f00 0%, #e65c00 50%, #d95700 100%)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 0 22px rgba(249, 115, 22, 0.28)';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle 
                      className="opacity-25" 
                      cx="12" 
                      cy="12" 
                      r="10" 
                      stroke="currentColor" 
                      strokeWidth="4"
                      fill="none"
                    />
                    <path 
                      className="opacity-75" 
                      fill="currentColor" 
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  AUTHENTICATING...
                </span>
              ) : (
                'LOG IN'
              )}
            </button>
          </form>

          {/* PIE DE TARJETA */}
          <div className="mt-12 text-center border-t border-slate-700/20 pt-5">
            <p
              className={`text-[10px] sm:text-[11px] font-mono tracking-wide opacity-65 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Valhalla Gym Management System · v1.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};