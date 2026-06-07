<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAMCStore } from '@/stores/amc';
import { useCustomerStore } from '@/stores/customers';
import { useAssetStore } from '@/stores/assets';

const amcStore = useAMCStore();
const customerStore = useCustomerStore();
const assetStore = useAssetStore();

const showForm = ref(false);
const editingContract = ref(null);

onMounted(async () => {
  await Promise.all([amcStore.fetchContracts(), customerStore.fetchCustomers(), assetStore.fetchAssets()]);
});

const form = ref({
  client: '',
  ac_asset: '',
  start_date: '',
  end_date: '',
  status: 'Active',
  amount: 0,
});

const resetForm = () => {
  form.value = {
    client: '',
    ac_asset: '',
    start_date: '',
    end_date: '',
    status: 'Active',
    amount: 0,
  };
  editingContract.value = null;
};

const startEdit = (contract: any) => {
  editingContract.value = contract;
  Object.assign(form.value, contract);
  showForm.value = true;
};

const handleSubmit = async () => {
  try {
    if (editingContract.value) {
      await amcStore.updateContract(editingContract.value.name, form.value);
    } else {
      await amcStore.createContract(form.value);
    }
    resetForm();
    showForm.value = false;
  } catch {
    alert('Failed to save contract');
  }
};
</script>

<template>
  <div class="contracts-view">
    <div class="header">
      <h1>AMC Contracts</h1>
      <button @click="showForm = true" class="btn-primary">+ Add Contract</button>
    </div>

    <div v-if="showForm" class="form-card">
      <h2>{{ editingContract ? 'Edit Contract' : 'New AMC Contract' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="form-group">
            <label>Client</label>
            <select v-model="form.client" required>
              <option value="">Select Client</option>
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
                {{ asset.asset_name }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>Start Date</label>
            <input v-model="form.start_date" type="date" required />
          </div>
          <div class="form-group">
            <label>End Date</label>
            <input v-model="form.end_date" type="date" required />
          </div>
          <div class="form-group">
            <label>Status</label>
            <select v-model="form.status">
              <option>Active</option>
              <option>Expired</option>
              <option>Renewed</option>
            </select>
          </div>
          <div class="form-group">
            <label>Amount (INR)</label>
            <input v-model="form.amount" type="number" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" @click="resetForm(); showForm = false" class="btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn-primary">
            {{ editingContract ? 'Update' : 'Create' }}
          </button>
        </div>
      </form>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Client</th>
            <th>Asset</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="contract in amcStore.contracts" :key="contract.name">
            <td>{{ contract.client }}</td>
            <td>{{ contract.ac_asset }}</td>
            <td>{{ contract.start_date }}</td>
            <td>{{ contract.end_date }}</td>
            <td>
              <span :class="['status-badge', contract.status.toLowerCase()]">
                {{ contract.status }}
              </span>
            </td>
            <td>{{ contract.amount ? contract.amount.toLocaleString() : '-' }}</td>
            <td>
              <button @click="startEdit(contract)" class="btn-edit">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.contracts-view {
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

.status-badge.expired {
  background: #f8d7da;
  color: #721c24;
}

.status-badge.renewed {
  background: #d1ecf1;
  color: #0c5460;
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