import { defineStore } from 'pinia';
import { ref } from 'vue';
import { amcApi } from '../api/amc';
import type { AMCContract } from '../api/types';

export const useAMCStore = defineStore('amc', () => {
  const contracts = ref<AMCContract[]>([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchContracts = async () => {
    loading.value = true;
    try {
      const res = await amcApi.getAll();
      contracts.value = res.data.data || [];
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const getActiveContracts = () => contracts.value.filter(c => c.status === 'Active');

  const createContract = async (contract: Omit<AMCContract, 'name'>) => {
    loading.value = true;
    try {
      await amcApi.create(contract);
      await fetchContracts();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateContract = async (name: string, contract: Partial<AMCContract>) => {
    loading.value = true;
    try {
      await amcApi.update(name, contract);
      await fetchContracts();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return { contracts, loading, error, fetchContracts, getActiveContracts, createContract, updateContract };
});