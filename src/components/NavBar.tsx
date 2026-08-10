import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSidebar } from '../context/SidebarContext';
import { useTheme } from '../context/ThemeContext';
import { PanelLeftClose, PanelLeftOpen, LogOut, LayoutDashboard, Users, Sun, Moon } from 'lucide-react';

export const NavBar: React.FC = () => {
  const { isExpanded, setIsExpanded } = useSidebar();
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/members', icon: Users, label: 'Members' },
  ];

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full z-50 transition-all duration-300 ease-in-out ${
          isExpanded ? 'w-64' : 'w-20'
        }`}
        style={{
          backgroundColor: isDark ? 'var(--color-sidebar-bg-dark)' : 'var(--color-sidebar-bg-light)',
          borderRight: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
        }}
      >
        <div className="flex flex-col h-full">
          {/* Logo & Toggle */}
          <div className={`flex items-center justify-between ${isExpanded ? 'p-4' : 'p-3'}`} style={{ borderBottom: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)' }}>
            {isExpanded && (
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{
                  background: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
                  border: '1px solid var(--color-brand-border)',
                  aspectRatio: '1',
                }}>
                  <span className="text-orange-500 font-black text-lg">V</span>
                </div>
                <span className="font-black tracking-widest uppercase text-sm whitespace-nowrap" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>Valhalla</span>
              </div>
            )}
            {!isExpanded && (
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{
                background: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
                border: '1px solid var(--color-brand-border)',
                aspectRatio: '1',
              }}>
                <span className="text-orange-500 font-black text-base">V</span>
              </div>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-lg transition-all duration-200 flex-shrink-0"
              style={{ 
                color: 'var(--color-brand)',
                backgroundColor: isDark ? 'rgba(249, 115, 22, 0.1)' : 'rgba(249, 115, 22, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(249, 115, 22, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(249, 115, 22, 0.1)';
              }}
            >
              {isExpanded ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
            </button>
          </div>

          {/* Navigation items */}
          <div className="flex-1 px-4 py-6 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-mono uppercase tracking-wider relative"
                  title={item.label}
                  style={{
                    borderRadius: '8px',
                    backgroundColor: isActive ? (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)') : 'transparent',
                    color: isActive ? 'var(--color-brand)' : (isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)'),
                  }}
                >
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      left: '0',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '3px',
                      height: '20px',
                      backgroundColor: 'var(--color-brand)',
                      borderRadius: '0 2px 2px 0',
                    }} />
                  )}
                  <item.icon className="w-5 h-5 flex-shrink-0" style={{ color: isActive ? 'var(--color-brand)' : (isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)') }} />
                  {isExpanded && <span className="whitespace-nowrap">{item.label}</span>}
                </button>
              );
            })}
          </div>

          {/* Theme toggle */}
          <div className="px-4 py-2">
            <button
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-orange-400 transition-all duration-200 text-sm font-mono uppercase tracking-wider"
              title="Toggle Theme"
              style={{
                borderRadius: '8px',
              }}
            >
              {isDark ? <Sun className="w-5 h-5 flex-shrink-0" /> : <Moon className="w-5 h-5 flex-shrink-0" />}
              {isExpanded && <span className="whitespace-nowrap">{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
            </button>
          </div>

          {/* Logout button */}
          <div className="p-4" style={{ borderTop: '1px solid var(--color-border)' }}>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-red-400 transition-all duration-200 text-sm font-mono uppercase tracking-wider"
              title="Logout"
              style={{
                borderRadius: '8px',
              }}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {isExpanded && <span className="whitespace-nowrap">Logout</span>}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};