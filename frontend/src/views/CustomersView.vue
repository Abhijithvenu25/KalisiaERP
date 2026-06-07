<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useCustomerStore } from '@/stores/customers';

const customerStore = useCustomerStore();
const showForm = ref(false);
const editingCustomer = ref(null);

onMounted(() => {
  customerStore.fetchCustomers();
});

const form = ref({
  customer_name: '',
  customer_type: 'Individual',
  customer_group: 'All Customers',
 territory: 'India',
 customer_address: '',
 contact_email: '',
 contact_mobile: '',
 pan: '',
 gstin: '',
});

const resetForm = () => {
  form.value = {
    customer_name: '',
    customer_type: 'Individual',
    customer_group: 'All Customers',
 territory: 'India',
 customer_address: '',
 contact_email: '',
 contact_mobile: '',
 pan: '',
 gstin: '',
  };
  editingCustomer.value = null;
};

const startEdit = (customer: any) => {
  editingCustomer.value = customer;
  Object.assign(form.value, customer);
  showForm.value = true;
};

const handleSubmit = async () => {
  try {
    if (editingCustomer.value) {
      await customerStore.updateCustomer(editingCustomer.value.name, form.value);
    } else {
      await customerStore.createCustomer(form.value);
    }
    resetForm();
    showForm.value = false;
  } catch {
    alert('Failed to save customer');
  }
};
</script>

<template>
  <div class="customers-view">
    <div class="header">
      <h1>Customers</h1>
      <button @click="showForm = true" class="btn-primary">+ Add Customer</button>
    </div>

    <div v-if="showForm" class="form-card">
      <h2>{{ editingCustomer ? 'Edit Customer' : 'New Customer' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="form-group">
            <label>Customer Name</label>
            <input v-model="form.customer_name" required />
          </div>
          <div class="form-group">
            <label>Type</label>
            <select v-model="form.customer_type">
              <option>Individual</option>
              <option>Company</option>
            </select>
          </div>
          <div class="form-group">
            <label>Customer Group</label>
            <select v-model="form.customer_group">
              <option>All Customers</option>
            </select>
          </div>
          <div class="form-group">
            <label>Territory</label>
            <select v-model="form.territory">
              <option>India</option>
            </select>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input v-model="form.contact_email" type="email" />
          </div>
          <div class="form-group">
            <label>Mobile</label>
            <input v-model="form.contact_mobile" />
          </div>
          <div class="form-group">
            <label>PAN</label>
            <input v-model="form.pan" />
          </div>
          <div class="form-group">
            <label>GSTIN</label>
            <input v-model="form.gstin" />
          </div>
          <div class="form-group full-width">
            <label>Address</label>
            <textarea v-model="form.customer_address" rows="3"></textarea>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" @click="resetForm(); showForm = false" class="btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn-primary">
            {{ editingCustomer ? 'Update' : 'Create' }}
          </button>
        </div>
      </form>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in customerStore.customers" :key="customer.name">
            <td>{{ customer.customer_name }}</td>
            <td>{{ customer.customer_type }}</td>
            <td>{{ customer.contact_email || '-' }}</td>
            <td>{{ customer.contact_mobile || '-' }}</td>
            <td class="truncate">{{ customer.customer_address || '-' }}</td>
            <td>
              <button @click="startEdit(customer)" class="btn-edit">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.customers-view {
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