import { defineStore } from 'pinia';
import { ref } from 'vue';
import { authApi } from '../api/auth';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const login = async (username: string, password: string) => {
    loading.value = true;
    error.value = null;

    try {
      await authApi.login(username, password);
      await fetchUser();
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Login failed';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore logout errors
    } finally {
      user.value = null;
      localStorage.removeItem('erp_username');
      localStorage.removeItem('erp_password');
    }
  };

  const fetchUser = async () => {
    try {
      const userData = await authApi.me();
      user.value = userData;
      return userData;
    } catch {
      user.value = null;
    }
  };

  return { user, loading, error, login, logout, fetchUser };
});
