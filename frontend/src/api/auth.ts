import api from './client';

export const authApi = {
  login: async (username: string, password: string) => {
    const res = await api.post('/method/login', { usr: username, pwd: password });
    return res.data;
  },
  logout: async () => {
    const res = await api.post('/method/logout');
    return res.data;
  },
  me: async () => {
    const res = await api.get('/method/frappe.auth.get_logged_user');
    return res.data;
  },
  csrf: async () => {
    await api.get('/api/method/frappe.auth.get_logged_user');
  },
};
