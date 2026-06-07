<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useServiceStore } from '@/stores/services';
import { useCustomerStore } from '@/stores/customers';
import { useAssetStore } from '@/stores/assets';

const serviceStore = useServiceStore();
const customerStore = useCustomerStore();
const assetStore = useAssetStore();

const showForm = ref(false);
const editingService = ref(null);

onMounted(async () => {
  await Promise.all([serviceStore.fetchServices(), customerStore.fetchCustomers(), assetStore.fetchAssets()]);
});

const form = ref({
  customer: '',
  ac_asset: '',
  service_date: '',
  engineer: '',
  work_done: '',
  parts_replaced: '',
  next_service_due: '',
});

const resetForm = () => {
  form.value = {
    customer: '',
    ac_asset: '',
    service_date: '',
    engineer: '',
    work_done: '',
    parts_replaced: '',
    next_service_due: '',
  };
  editingService.value = null;
};

const startEdit = (service: any) => {
  editingService.value = service;
  Object.assign(form.value, service);
  showForm.value = true;
};

const handleSubmit = async () => {
  try {
    if (editingService.value) {
      await serviceStore.updateService(editingService.value.name, form.value);
    } else {
      await serviceStore.createService(form.value);
    }
    resetForm();
    showForm.value = false;
  } catch {
    alert('Failed to save service report');
  }
};
</script>

<template>
  <div class="services-view">
    <div class="header">
      <h1>Service Reports</h1>
      <button @click="showForm = true" class="btn-primary">+ Add Service Report</button>
    </div>

    <div v-if="showForm" class="form-card">
      <h2>{{ editingService ? 'Edit Service Report' : 'New Service Report' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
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
            <label>AC Asset</label>
            <select v-model="form.ac_asset" required>
              <option value="">Select Asset</option>
              <option v-for="asset in assetStore.assets" :key="asset.name" :value="asset.name">
                {{ asset.asset_name }} ({{ asset.serial_number }})
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>Service Date</label>
            <input v-model="form.service_date" type="date" required />
          </div>
          <div class="form-group">
            <label>Engineer</label>
            <input v-model="form.engineer" required />
          </div>
          <div class="form-group full-width">
            <label>Work Done</label>
            <textarea v-model="form.work_done" rows="4"></textarea>
          </div>
          <div class="form-group full-width">
            <label>Parts Replaced</label>
            <textarea v-model="form.parts_replaced" rows="3"></textarea>
          </div>
          <div class="form-group">
            <label>Next Service Due</label>
            <input v-model="form.next_service_due" type="date" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" @click="resetForm(); showForm = false" class="btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn-primary">
            {{ editingService ? 'Update' : 'Create' }}
          </button>
        </div>
      </form>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Asset</th>
            <th>Service Date</th>
            <th>Engineer</th>
            <th>Work Done</th>
            <th>Next Service Due</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="service in serviceStore.services" :key="service.name">
            <td>{{ service.customer }}</td>
            <td>{{ service.ac_asset }}</td>
            <td>{{ service.service_date }}</td>
            <td>{{ service.engineer }}</td>
            <td class="truncate">{{ service.work_done }}</td>
            <td>{{ service.next_service_due || '-' }}</td>
            <td>
              <button @click="startEdit(service)" class="btn-edit">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.services-view {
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

.form-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-card h2 {
  margin-bottom: 1.5rem;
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

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
  font-size: 0.875rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.875rem;
  font-family: inherit;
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

.truncate {
  max-width: 300px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-edit {
  padding: 0.5rem 1rem;
  background: #ffc107;
  color: #333;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>