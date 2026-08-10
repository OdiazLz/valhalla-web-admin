import api from '../api/axios';

export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}

export interface CreateSubscriptionDTO {
  user_id: string;
  plan_id: string;
  start_date: string;
  end_date: string;
}

export const subscriptionService = {
  // Crear una subscription
  createSubscription: async (data: CreateSubscriptionDTO) => {
    const response = await api.post('/subscriptions', data);
    return response.data;
  },

  // Obtener subscription activa de un usuario
  getActiveSubscription: async (userId: string) => {
    const response = await api.get(`/subscriptions/user/${userId}/active`);
    return response.data;
  }
};