import { defineStore } from 'pinia';
import { ref } from 'vue';
import { customerApi } from '../api/customers';
import { api } from '../api/client';

export const useCustomerStore = defineStore('customers', () => {
  const customers = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchCustomers = async () => {
    loading.value = true;
    try {
      const res = await customerApi.getAll();
      customers.value = res.data.data || [];
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const createCustomer = async (customer: any) => {
    loading.value = true;
    try {
      await api.post('/resource/Customer', customer);
      await fetchCustomers();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateCustomer = async (name: string, customer: any) => {
    loading.value = true;
    try {
      await api.put(`/resource/Customer/${name}`, customer);
      await fetchCustomers();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return { customers, loading, error, fetchCustomers, createCustomer, updateCustomer };
});