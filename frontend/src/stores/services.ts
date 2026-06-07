import { defineStore } from 'pinia';
import { ref } from 'vue';
import { serviceApi } from '../api/service';
import type { ServiceReport } from '../api/types';

export const useServiceStore = defineStore('services', () => {
  const services = ref<ServiceReport[]>([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchServices = async () => {
    loading.value = true;
    try {
      const res = await serviceApi.getAll();
      services.value = res.data.data || [];
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const createService = async (service: Omit<ServiceReport, 'name'>) => {
    loading.value = true;
    try {
      await serviceApi.create(service);
      await fetchServices();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateService = async (name: string, service: Partial<ServiceReport>) => {
    loading.value = true;
    try {
      await serviceApi.update(name, service);
      await fetchServices();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return { services, loading, error, fetchServices, createService, updateService };
});