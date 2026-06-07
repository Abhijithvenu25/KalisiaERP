<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAssetStore } from '@/stores/assets';
import { useCustomerStore } from '@/stores/customers';

const assetStore = useAssetStore();
const customerStore = useCustomerStore();

const showForm = ref(false);
const editingAsset = ref(null);

onMounted(async () => {
  await Promise.all([assetStore.fetchAssets(), customerStore.fetchCustomers()]);
});

const form = ref({
  asset_name: '',
  serial_number: '',
  customer: '',
  ac_type: 'Split AC',
  brand: '',
  model: '',
  capacity: '',
  install_date: '',
  status: 'Active',
});

const resetForm = () => {
  form.value = {
    asset_name: '',
    serial_number: '',
    customer: '',
    ac_type: 'Split AC',
    brand: '',
    model: '',
    capacity: '',
    install_date: '',
    status: 'Active',
  };
  editingAsset.value = null;
};

const startEdit = (asset: any) => {
  editingAsset.value = asset;
  Object.assign(form.value, asset);
  showForm.value = true;
};

const handleSubmit = async () => {
  try {
    if (editingAsset.value) {
      await assetStore.updateAsset(editingAsset.value.name, form.value);
    } else {
      await assetStore.createAsset(form.value);
    }
    resetForm();
    showForm.value = false;
  } catch {
    alert('Failed to save asset');
  }
};

const handleDelete = async (name: string) => {
  if (confirm('Are you sure you want to delete this asset?')) {
    await assetStore.deleteAsset(name);
  }
};
</script>

<template>
  <div class="assets-view">
    <div class="header">
      <h1>HVAC Assets</h1>
      <button @click="showForm = true" class="btn-primary">+ Add Asset</button>
    </div>

    <div v-if="showForm" class="form-card">
      <h2>{{ editingAsset ? 'Edit Asset' : 'Add New Asset' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="form-group">
            <label>Asset Name</label>
            <input v-model="form.asset_name" required />
          </div>
          <div class="form-group">
            <label>Serial Number</label>
            <input v-model="form.serial_number" required />
          </div>
          <div class="form-group">
            <label>Customer</label>
            <select v-model="form.customer" required>
              <option value="">Select Customer</option>
              <option v-for="c in customerStore.customers" :key="c.name" :value="c.name">
                {{ c.name }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>AC Type</label>
            <select v-model="form.ac_type">
              <option>Split AC</option>
              <option>Window AC</option>
              <option>Central AC</option>
              <option>Cassette AC</option>
            </select>
          </div>
          <div class="form-group">
            <label>Brand</label>
            <input v-model="form.brand" />
          </div>
          <div class="form-group">
            <label>Model</label>
            <input v-model="form.model" />
          </div>
          <div class="form-group">
            <label>Capacity (Tons)</label>
            <input v-model="form.capacity" />
          </div>
          <div class="form-group">
            <label>Install Date</label>
            <input v-model="form.install_date" type="date" />
          </div>
          <div class="form-group">
            <label>Status</label>
            <select v-model="form.status">
              <option>Active</option>
              <option>Under Maintenance</option>
              <option>Decommissioned</option>
            </select>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" @click="resetForm(); showForm = false" class="btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn-primary">
            {{ editingAsset ? 'Update' : 'Create' }}
          </button>
        </div>
      </form>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Asset Name</th>
            <th>Serial Number</th>
            <th>Customer</th>
            <th>Type</th>
            <th>Brand</th>
            <th>Status</th>
            <th>Install Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="asset in assetStore.assets" :key="asset.name">
            <td>{{ asset.asset_name }}</td>
            <td>{{ asset.serial_number }}</td>
            <td>{{ asset.customer }}</td>
            <td>{{ asset.ac_type }}</td>
            <td>{{ asset.brand }}</td>
            <td>
              <span :class="['status-badge', asset.status.toLowerCase().replace(/\s+/g, '-')]">
                {{ asset.status }}
              </span>
            </td>
            <td>{{ asset.install_date }}</td>
            <td>
              <button @click="startEdit(asset)" class="btn-edit">Edit</button>
              <button @click="handleDelete(asset.name)" class="btn-delete">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.assets-view {
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

h1 {
  color: #333;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

.btn-primary:hover {
  background: #5a67d8;
}

.form-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-card h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
  font-size: 0.875rem;
}

.form-group input,
.form-group select {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.875rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.table-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  background: #f8f9fa;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #e9ecef;
}

.data-table td {
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
}

.data-table tr:hover {
  background: #f8f9fa;
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-badge.active {
  background: #d4edda;
  color: #155724;
}

.status-badge.under-maintenance {
  background: #fff3cd;
  color: #856404;
}

.status-badge.decommissioned {
  background: #f8d7da;
  color: #721c24;
}

.btn-edit {
  padding: 0.5rem 1rem;
  background: #ffc107;
  color: #333;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 0.5rem;
}

.btn-delete {
  padding: 0.5rem 1rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>