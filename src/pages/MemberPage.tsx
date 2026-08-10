import React, { useEffect, useState } from 'react';
import { memberService } from '../services/memberService';
import { planService } from '../services/planService';
import { subscriptionService } from '../services/subscriptionService';
import type { Member } from '../services/memberService';
import type { Plan } from '../services/planService';
import { useSidebar } from '../context/SidebarContext';
import { useTheme } from '../context/ThemeContext';
import { Users, Search, Plus, UserCheck, Clock, X, TrendingUp, Activity, Calendar, Phone, Mail, AlertCircle } from 'lucide-react';

export const MembersPage: React.FC = () => {
  const { isExpanded } = useSidebar();
  const { isDark } = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isActiveFilter, setIsActiveFilter] = useState<boolean | undefined>(undefined);
  const [plans, setPlans] = useState<Plan[]>([]);

  // Estado del Modal para Nuevo Miembro
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    plan_id: '',
    start_date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Cargar miembros desde la API
  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await memberService.getMembers(searchTerm, isActiveFilter);
      setMembers(res.data);
    } catch (err) {
      console.error('Error al obtener miembros:', err);
    } finally {
      setLoading(false);
    }
  };

  // Cargar planes desde la API
  const fetchPlans = async () => {
    try {
      const res = await planService.getPlans();
      setPlans(res.data);
    } catch (err) {
      console.error('Error al obtener planes:', err);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMembers();
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm, isActiveFilter]);

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Manejar submit del formulario del drawer
  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Primero crear el usuario/miembro
      const memberData = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone,
      };
      const memberResponse = await memberService.createMember(memberData);
      const userId = memberResponse.data.id;

      // Calcular fecha final basada en el plan
      const startDate = formData.start_date || new Date().toISOString().split('T')[0];
      const endDate = calculateEndDate(startDate, formData.plan_id);

      // Luego crear la subscription
      const subscriptionData = {
        user_id: userId,
        plan_id: formData.plan_id,
        start_date: startDate,
        end_date: endDate,
      };
      await subscriptionService.createSubscription(subscriptionData);

      setIsModalOpen(false);
      setFormData({ first_name: '', last_name: '', email: '', phone: '', plan_id: '', start_date: '' });
      fetchMembers(); // Recargar tabla
      
      // Mostrar notificación de éxito
      setNotification({ type: 'success', message: 'Member registered successfully' });
      setTimeout(() => setNotification(null), 3000);
    } catch (err: any) {
      console.error('Error al registrar miembro:', err);
      const errorMessage = err.response?.data?.message || 'Failed to register member. Please try again.';
      setNotification({ type: 'error', message: errorMessage });
      setTimeout(() => setNotification(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Cerrar drawer y limpiar formulario
  const handleCloseDrawer = () => {
    setIsModalOpen(false);
    setFormData({ first_name: '', last_name: '', email: '', phone: '', plan_id: '', start_date: '' });
  };

  const getStatusBadge = (status: boolean) => {
    if (status) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold" style={{
          backgroundColor: 'var(--color-success-bg)',
          color: 'var(--color-success)',
          border: '1px solid var(--color-success-border)',
        }}>
          <UserCheck className="w-3 h-3" /> ACTIVE
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold" style={{
          backgroundColor: 'var(--color-danger-bg)',
          color: 'var(--color-danger)',
          border: '1px solid var(--color-danger-border)',
        }}>
          <Clock className="w-3 h-3" /> INACTIVE
        </span>
      );
    }
  };

  // Calcular fecha final basada en el plan
  const calculateEndDate = (startDate: string, planId: string): string => {
    const plan = plans.find(p => p.id === planId);
    if (!plan || !startDate) return '';
    
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + plan.duration_days);
    return end.toISOString().split('T')[0];
  };

  const calculatedEndDate = formData.start_date && formData.plan_id 
    ? calculateEndDate(formData.start_date, formData.plan_id) 
    : '';

  return (
    <div 
      className="min-h-screen p-6 sm:p-10 font-sans relative select-none transition-all duration-300"
      style={{ 
        backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
        color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
        paddingLeft: isExpanded ? '268px' : '88px'
      }}
    >
      <style>{`
        @media (max-width: 768px) {
          .drawer-full-mobile {
            width: 100vw !important;
            left: 0 !important;
            border-left: none !important;
          }
        }
      `}</style>
      
      {/* ENCABEZADO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-wide uppercase flex items-center gap-3" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>
            <Users className="w-6 h-6" style={{ color: 'var(--color-brand)' }} />
            MEMBER <span style={{ color: 'var(--color-brand)' }}>DATABASE</span>
          </h1>
          <p className="text-xs mt-1 uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>
            Valhalla Gym Member Directory & Status Management
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="text-sm font-medium py-2 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
          style={{
            border: '1px solid var(--color-brand)',
            color: 'var(--color-brand)',
            backgroundColor: 'transparent',
            borderRadius: '8px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-brand-subtle)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <Plus className="w-4 h-4" /> Register New Member
        </button>
      </div>

      {/* ESTADÍSTICAS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{
              backgroundColor: 'var(--color-brand-subtle)',
              border: '1px solid var(--color-brand-border)',
            }}>
              <Users className="w-5 h-5" style={{ color: 'var(--color-brand)' }} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>Total</span>
          </div>
          <div className="text-2xl font-semibold mb-1" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>{members.length}</div>
          <div className="text-xs" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Total Members</div>
        </div>

        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{
              backgroundColor: 'var(--color-success-bg)',
              border: '1px solid var(--color-success-border)',
            }}>
              <UserCheck className="w-5 h-5" style={{ color: 'var(--color-success)' }} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>Active</span>
          </div>
          <div className="text-2xl font-semibold mb-1" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>{members.filter(m => m.status).length}</div>
          <div className="text-xs" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Active Members</div>
        </div>

        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{
              backgroundColor: 'var(--color-danger-bg)',
              border: '1px solid var(--color-danger-border)',
            }}>
              <Clock className="w-5 h-5" style={{ color: 'var(--color-danger)' }} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>Inactive</span>
          </div>
          <div className="text-2xl font-semibold mb-1" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>{members.filter(m => !m.status).length}</div>
          <div className="text-xs" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Inactive Members</div>
        </div>

        <div style={{
          backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        }}>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{
              backgroundColor: 'var(--color-success-bg)',
              border: '1px solid var(--color-success-border)',
            }}>
              <TrendingUp className="w-5 h-5" style={{ color: 'var(--color-success)' }} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>Rate</span>
          </div>
          <div className="text-2xl font-semibold mb-1" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>
            {members.length > 0 ? Math.round((members.filter(m => m.status).length / members.length) * 100) : 0}%
          </div>
          <div className="text-xs" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Active Rate</div>
        </div>
      </div>

      {/* FILTROS Y BÚSQUEDA */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="md:col-span-2 relative">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 pl-12 py-3 text-sm font-mono transition-all duration-200 outline-none rounded-lg placeholder-slate-500"
            style={{
              backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
              border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
              borderRadius: '8px',
              color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--color-brand)';
              e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
              e.target.style.outline = 'none';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
              e.target.style.boxShadow = 'none';
            }}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--color-brand)' }} />
        </div>

        <select
          value={isActiveFilter === undefined ? '' : isActiveFilter.toString()}
          onChange={(e) => {
            const value = e.target.value;
            setIsActiveFilter(value === '' ? undefined : value === 'true');
          }}
          className="px-4 py-3 text-sm font-mono transition-all duration-200 outline-none rounded-lg cursor-pointer"
          style={{
            backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
            border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
            borderRadius: '8px',
            color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--color-brand)';
            e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
            e.target.style.outline = 'none';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
            e.target.style.boxShadow = 'none';
          }}
        >
          <option value="">ALL STATUSES</option>
          <option value="true">ACTIVE ONLY</option>
          <option value="false">INACTIVE ONLY</option>
        </select>
      </div>

      {/* TABLA DE ATHLETES */}
      <div style={{
        backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
        border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
        borderRadius: '12px',
        boxShadow: isDark ? 'var(--shadow-card)' : 'var(--shadow-card-light)',
        overflow: 'hidden',
      }}>
        {loading ? (
          <div className="p-12 text-center text-orange-400 font-mono text-sm tracking-widest animate-pulse">
            LOADING ATHLETE DATA...
          </div>
        ) : members.length === 0 ? (
          <div className="p-12 text-center font-mono text-sm tracking-widest" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>
            NO MEMBERS FOUND.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr style={{ borderBottom: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)' }}>
                  <th className="p-4 pl-6 text-[11px] font-mono font-semibold tracking-wider uppercase" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Member</th>
                  <th className="p-4 text-[11px] font-mono font-semibold tracking-wider uppercase" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Contact Info</th>
                  <th className="p-4 text-[11px] font-mono font-semibold tracking-wider uppercase" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Status</th>
                  <th className="p-4 text-[11px] font-mono font-semibold tracking-wider uppercase" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Joined Date</th>
                  <th className="p-4 pr-6 text-[11px] font-mono font-semibold tracking-wider uppercase" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y font-mono text-xs" style={{ borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)' }}>
                {members.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold" style={{
                          backgroundColor: isDark ? 'var(--color-surface-hover-dark)' : 'var(--color-surface-hover-light)',
                          border: '1px solid var(--color-brand-border)',
                          color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                        }}>
                          {member.first_name[0]}{member.last_name[0]}
                        </div>
                        <div>
                          <div className="font-semibold text-sm" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>
                            {member.first_name} {member.last_name}
                          </div>
                          <div className="text-[10px] uppercase tracking-wider" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>
                            ID: {member.id.slice(0, 8)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 mb-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>
                        <Mail className="w-3 h-3" style={{ color: 'var(--color-brand)' }} />
                        {member.email}
                      </div>
                      <div className="flex items-center gap-2 text-[10px]" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>
                        <Phone className="w-3 h-3" style={{ color: 'var(--color-brand)' }} />
                        {member.phone}
                      </div>
                    </td>
                    <td className="p-4">{getStatusBadge(member.status)}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>
                        <Calendar className="w-3 h-3" style={{ color: 'var(--color-brand)' }} />
                        {new Date(member.created_at).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                    </td>
                    <td className="p-4 pr-6">
                      <button
                        onClick={() => {/* TODO: Add edit functionality */}}
                        className="p-2 rounded-lg hover:text-orange-400 hover:bg-orange-400/10 transition-all duration-200 opacity-0 group-hover:opacity-100"
                        style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}
                      >
                        <Activity className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DRAWER REGISTRAR NUEVO MIEMBRO */}
      {isModalOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 z-50"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.48)',
              backdropFilter: 'blur(1px)',
            }}
            onClick={handleCloseDrawer}
          />

          {/* Drawer */}
          <div 
            className={`fixed top-0 right-0 z-50 flex flex-col shadow-2xl ${isMobile ? 'w-full' : ''}`}
            style={{
              width: isMobile ? '100vw' : 'min(540px, 100vw)',
              height: '100dvh',
              backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
              borderLeft: isMobile ? 'none' : (isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)'),
              transform: 'translateX(0)',
              transition: 'transform 240ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >

            {/* Header */}
            <div className="flex items-center justify-between p-6" style={{ borderBottom: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)' }}>
              <div>
                <h2 className="text-xl font-semibold" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>
                  New <span style={{ color: 'var(--color-brand)' }}>Member</span>
                </h2>
                <p className="text-sm mt-1" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>
                  Create a new gym member and assign a membership
                </p>
              </div>
              <button 
                type="button"
                onClick={handleCloseDrawer}
                className="p-2 rounded-lg transition-colors hover:bg-slate-800/50"
                style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <form id="memberForm" onSubmit={handleCreateMember} className="space-y-6 pb-24">
                {/* Personal Information Section */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--color-brand)' }}>
                    Personal Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>First Name</label>
                      <input
                        type="text"
                        required
                        value={formData.first_name}
                        onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                        className="w-full px-4 py-3 text-sm transition-all duration-200 outline-none rounded-lg"
                        style={{
                          backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
                          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                          borderRadius: '8px',
                          color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                          height: '48px',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'var(--color-brand)';
                          e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
                          e.target.style.outline = 'none';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Last Name</label>
                      <input
                        type="text"
                        required
                        value={formData.last_name}
                        onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                        className="w-full px-4 py-3 text-sm transition-all duration-200 outline-none rounded-lg"
                        style={{
                          backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
                          border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                          borderRadius: '8px',
                          color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                          height: '48px',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'var(--color-brand)';
                          e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
                          e.target.style.outline = 'none';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-sm transition-all duration-200 outline-none rounded-lg"
                      style={{
                        backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
                        border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                        borderRadius: '8px',
                        color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                        height: '48px',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--color-brand)';
                        e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
                        e.target.style.outline = 'none';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-sm transition-all duration-200 outline-none rounded-lg"
                      style={{
                        backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
                        border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                        borderRadius: '8px',
                        color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                        height: '48px',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--color-brand)';
                        e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
                        e.target.style.outline = 'none';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: '1px', backgroundColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)', opacity: 0.5 }} />

                {/* Membership Section */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--color-brand)' }}>
                    Membership
                  </h3>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Membership Plan</label>
                    <select
                      required
                      value={formData.plan_id}
                      onChange={(e) => setFormData({ ...formData, plan_id: e.target.value })}
                      className="w-full px-4 py-3 text-sm transition-all duration-200 outline-none rounded-lg cursor-pointer"
                      style={{
                        backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
                        border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                        borderRadius: '8px',
                        color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                        height: '48px',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--color-brand)';
                        e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
                        e.target.style.outline = 'none';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="">Select a membership plan</option>
                      {plans.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} - ${plan.price} ({plan.duration_days} days)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)' }}>Start Date</label>
                    <input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      className="w-full px-4 py-3 text-sm transition-all duration-200 outline-none rounded-lg"
                      style={{
                        backgroundColor: isDark ? 'var(--color-app-bg-dark)' : 'var(--color-app-bg-light)',
                        border: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                        borderRadius: '8px',
                        color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)',
                        height: '48px',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--color-brand)';
                        e.target.style.boxShadow = '0 0 0 2px var(--color-brand-subtle)';
                        e.target.style.outline = 'none';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {calculatedEndDate && (
                    <div style={{ marginTop: '16px', opacity: 1, transition: 'opacity 200ms ease-in' }}>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-brand)' }}>Membership Ends</label>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }} />
                        <div>
                          <div className="text-base font-medium" style={{ color: isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)' }}>
                            {new Date(calculatedEndDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </div>
                          <div className="text-xs mt-0.5" style={{ color: isDark ? 'var(--color-text-muted-dark)' : 'var(--color-text-muted-light)' }}>
                            Calculated from the selected plan
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </div>

            {/* Footer */}
            <div 
              className="p-6 flex gap-3"
              style={{ 
                borderTop: isDark ? '1px solid var(--color-border-dark)' : '1px solid var(--color-border-light)',
                position: 'sticky',
                bottom: 0,
                backgroundColor: isDark ? 'var(--color-surface-dark)' : 'var(--color-surface-light)',
              }}
            >
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="flex-1 py-3 rounded-lg border text-sm font-medium transition-all duration-200 cursor-pointer"
                style={{
                  borderColor: isDark ? 'var(--color-border-dark)' : 'var(--color-border-light)',
                  backgroundColor: 'transparent',
                  borderRadius: '8px',
                  color: isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)',
                  height: '48px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)';
                  e.currentTarget.style.color = isDark ? 'var(--color-text-primary-dark)' : 'var(--color-text-primary-light)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = isDark ? 'var(--color-text-secondary-dark)' : 'var(--color-text-secondary-light)';
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="memberForm"
                disabled={isSubmitting}
                className="flex-1 py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium cursor-pointer"
                style={{
                  background: 'var(--color-brand)',
                  color: '#ffffff',
                  borderRadius: '8px',
                  boxShadow: '0 4px 14px rgba(249,115,22,0.12)',
                  height: '48px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-brand-hover)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--color-brand)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {isSubmitting ? 'Registering...' : 'Register Member'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Notification Toast */}
      {notification && (
        <div
          className="fixed top-4 right-4 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl transition-all duration-300"
          style={{
            backgroundColor: notification.type === 'success' 
              ? 'var(--color-success-bg)' 
              : 'var(--color-danger-bg)',
            border: notification.type === 'success'
              ? '1px solid var(--color-success-border)'
              : '1px solid var(--color-danger-border)',
            color: notification.type === 'success'
              ? 'var(--color-success)'
              : 'var(--color-danger)',
            animation: 'slideIn 0.3s ease-out',
            minWidth: '320px',
          }}
        >
          {notification.type === 'success' ? (
            <UserCheck className="w-6 h-6 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-6 h-6 flex-shrink-0" />
          )}
          <span className="text-base font-semibold">{notification.message}</span>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};