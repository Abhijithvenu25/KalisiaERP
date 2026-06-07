import { defineStore } from 'pinia';
import { ref } from 'vue';
import { assetApi } from '../api/assets';
import type { Asset } from '../api/types';

export const useAssetStore = defineStore('assets', () => {
  const assets = ref<Asset[]>([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchAssets = async () => {
    loading.value = true;
    try {
      const res = await assetApi.getAll();
      assets.value = res.data.data || [];
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const createAsset = async (asset: Omit<Asset, 'name'>) => {
    loading.value = true;
    try {
      await assetApi.create(asset);
      await fetchAssets();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateAsset = async (name: string, asset: Partial<Asset>) => {
    loading.value = true;
    try {
      await assetApi.update(name, asset);
      await fetchAssets();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteAsset = async (name: string) => {
    loading.value = true;
    try {
      await assetApi.delete(name);
      assets.value = assets.value.filter((a) => a.name !== name);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return { assets, loading, error, fetchAssets, createAsset, updateAsset, deleteAsset };
});