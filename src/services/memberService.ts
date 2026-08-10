import api from '../api/axios';

export interface Member {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  status: boolean;
  created_at: string;
}

export interface CreateMemberDTO {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
}

export const memberService = {
  // Obtener lista de miembros con filtro y búsqueda
  getMembers: async (search?: string, isActive?: boolean) => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (isActive !== undefined) params.append('is_active', isActive.toString());

    const response = await api.get(`/members?${params.toString()}`);
    return response.data;
  },

  // Registrar un nuevo miembro
  createMember: async (data: CreateMemberDTO) => {
    const response = await api.post('/members', data);
    return response.data;
  },

  // Actualizar estado del miembro (is_active: true/false)
  updateStatus: async (id: string, is_active: boolean) => {
    const response = await api.patch(`/members/${id}/status`, { is_active });
    return response.data;
  }
};