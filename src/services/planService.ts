import api from '../api/axios';

export interface Plan {
  id: string;
  name: string;
  duration_days: number;
  price: number;
  description: string;
  is_active: boolean;
  created_at: string;
}

export const planService = {
  // Obtener lista de planes
  getPlans: async () => {
    const response = await api.get('/plans');
    return response.data;
  }
};