<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAssetStore } from '@/stores/assets';
import { useServiceStore } from '@/stores/services';
import { useAMCStore } from '@/stores/amc';
import { useCustomerStore } from '@/stores/customers';

const assetStore = useAssetStore();
const serviceStore = useServiceStore();
const amcStore = useAMCStore();
const customerStore = useCustomerStore();

onMounted(async () => {
  await Promise.all([
    assetStore.fetchAssets(),
    serviceStore.fetchServices(),
    amcStore.fetchContracts(),
    customerStore.fetchCustomers(),
  ]);
});
</script>

<template>
  <div class="dashboard">
    <h1>Dashboard</h1>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📦</div>
        <div class="stat-info">
          <h3>{{ assetStore.assets.length }}</h3>
          <p>Total Assets</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">🔧</div>
        <div class="stat-info">
          <h3>{{ serviceStore.services.length }}</h3>
          <p>Service Records</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">📄</div>
        <div class="stat-info">
          <h3>{{ amcStore.contracts.length }}</h3>
          <p>AMC Contracts</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-info">
          <h3>{{ customerStore.customers.length }}</h3>
          <p>Customers</p>
        </div>
      </div>
    </div>

    <div class="recent-section">
      <h2>Recent Activity</h2>
      <div class="activity-grid">
        <div class="activity-card">
          <h3>📦 Recent Assets</h3>
          <ul>
            <li v-for="asset in assetStore.assets.slice(0, 5)" :key="asset.name">
              {{ asset.asset_name }} - {{ asset.customer }}
            </li>
          </ul>
        </div>

        <div class="activity-card">
          <h3>🔧 Recent Services</h3>
          <ul>
            <li v-for="service in serviceStore.services.slice(0, 5)" :key="service.name">
              {{ service.ac_asset }} - {{ service.service_date }}
            </li>
          </ul>
        </div>

        <div class="activity-card">
          <h3>📄 Active Contracts</h3>
          <ul>
            <li v-for="contract in amcStore.contracts.filter(c => c.status === 'Active').slice(0, 5)" :key="contract.name">
              {{ contract.client }} - {{ contract.ac_asset }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  max-width: 1400px;
  margin: 0 auto;
}

h1 {
  color: #333;
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-info h3 {
  margin: 0;
  font-size: 2rem;
  color: #667eea;
}

.stat-info p {
  margin: 0;
  color: #666;
  font-size: 0.875rem;
}

.recent-section h2 {
  color: #333;
  margin-bottom: 1rem;
}

.activity-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.activity-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.activity-card h3 {
  margin: 0 0 1rem;
  color: #333;
  font-size: 1.1rem;
}

.activity-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.activity-card li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
  color: #666;
  font-size: 0.9rem;
}

.activity-card li:last-child {
  border-bottom: none;
}
</style>