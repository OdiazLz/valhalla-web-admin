import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useSidebar } from '../context/SidebarContext';
import { useTheme } from '../context/ThemeContext';
import { Users, Activity, TrendingUp, Calendar, DollarSign } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { isExpanded } = useSidebar();
  const { isDark } = useTheme();

  return (
    <div 
      className="min-h-screen p-4 sm:p-6 md:p-8 transition-all duration-300"
      style={{ 
        backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
        paddingLeft: isExpanded ? '268px' : '88px'
      }}
    >
      {/* HEADER */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-6 gap-4" style={{ borderBottom: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)' }}>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>Dashboard</h1>
          <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Welcome back, <span className="font-medium" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>{user?.email}</span></p>
        </div>
        <div className="flex items-center gap-2 text-sm" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>
          <Calendar className="w-4 h-4" />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </header>

      {/* GRID DE TARJETAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Tarjeta Miembros */}
        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              backgroundColor: 'var(--color-brand-subtle)',
              border: '1px solid var(--color-brand-border)',
            }}>
              <Users className="w-6 h-6" style={{ color: 'var(--color-brand)' }} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>Total</span>
          </div>
          <h3 className="text-3xl font-semibold" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>1,248</h3>
          <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Active Members</p>
        </div>

        {/* Tarjeta Activity */}
        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              backgroundColor: 'var(--color-success-bg)',
              border: '1px solid var(--color-success-border)',
            }}>
              <Activity className="w-6 h-6" style={{ color: 'var(--color-success)' }} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>24h</span>
          </div>
          <h3 className="text-3xl font-semibold" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>342</h3>
          <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Check-ins Today</p>
        </div>

        {/* Tarjeta Revenue */}
        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              backgroundColor: 'var(--color-brand-subtle)',
              border: '1px solid var(--color-brand-border)',
            }}>
              <DollarSign className="w-6 h-6" style={{ color: 'var(--color-brand)' }} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>Month</span>
          </div>
          <h3 className="text-3xl font-semibold" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>$98.5K</h3>
          <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Revenue</p>
        </div>

        {/* Tarjeta Growth */}
        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              backgroundColor: 'var(--color-success-bg)',
              border: '1px solid var(--color-success-border)',
            }}>
              <TrendingUp className="w-6 h-6" style={{ color: 'var(--color-success)' }} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-green-400">+12%</span>
          </div>
          <h3 className="text-3xl font-semibold" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>89%</h3>
          <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Retention Rate</p>
        </div>

      </div>

      {/* Sección de actividad reciente */}
      <div style={{
        backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
        border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
        borderRadius: '12px',
        boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        overflow: 'hidden',
      }}>
        <div className="p-6" style={{ borderBottom: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)' }}>
          <h2 className="text-lg font-semibold" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>Recent Activity</h2>
          <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Latest member registrations and check-ins</p>
        </div>
        <div className="p-6" style={{ minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="text-center">
            <Activity className="w-12 h-12 mx-auto mb-4" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }} />
            <p className="text-sm" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>No recent activity to display</p>
          </div>
        </div>
      </div>

    </div>
  );
};