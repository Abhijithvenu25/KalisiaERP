<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRoute, useRouter } from 'vue-router';

const authStore = useAuthStore();
const route = useRoute();
const router = useRouter();

const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};

const menuItems = [
  { path: '/assets', label: 'Assets', icon: '📦' },
  { path: '/services', label: 'Services', icon: '🔧' },
  { path: '/contracts', label: 'AMC Contracts', icon: '📄' },
  { path: '/customers', label: 'Customers', icon: '👥' },
];
</script>

<template>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="logo">
        <h2>HVAC</h2>
        <p>Management</p>
      </div>

      <nav class="nav-menu">
        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: route.path.startsWith(item.path) }"
        >
          <span class="icon">{{ item.icon }}</span>
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="user-section">
        <span>{{ authStore.user || 'User' }}</span>
        <button @click="handleLogout" class="logout-btn">Logout</button>
      </div>
    </aside>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  background: #f0f2f5;
}

.sidebar {
  width: 280px;
  background: linear-gradient(180deg, #2c3e50 0%, #34495e 100%);
  color: white;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

.logo {
  padding: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo h2 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 600;
}

.logo p {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  opacity: 0.8;
}

.nav-menu {
  flex: 1;
  padding: 1rem 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border-right: 3px solid #3498db;
}

.nav-item.active {
  background: rgba(52, 152, 219, 0.2);
  color: white;
  border-right: 3px solid #3498db;
}

.icon {
  font-size: 1.5rem;
  width: 24px;
  text-align: center;
}

.user-section {
  padding: 1.5rem 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-section span {
  font-weight: 500;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  text-align: center;
}

.logout-btn {
  padding: 0.75rem 1rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s ease;
  font-weight: 500;
}

.logout-btn:hover {
  background: #c0392b;
}

.main-content {
  flex: 1;
  background: #f0f2f5;
  padding: 2rem;
  overflow-y: auto;
}

/* Scrollbar styling */
.main-content::-webkit-scrollbar {
  width: 8px;
}

.main-content::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.main-content::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.main-content::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .sidebar {
    width: 240px;
  }

  .nav-item {
    padding: 1rem 1.5rem;
    gap: 0.75rem;
  }

  .main-content {
    padding: 1.5rem;
  }
}

@media (max-width: 768px) {
  .app-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    height: auto;
  }

  .nav-menu {
    display: flex;
    overflow-x: auto;
    padding: 1rem 0;
  }

  .nav-item {
    flex-shrink: 0;
    padding: 1rem;
    gap: 0.5rem;
  }

  .main-content {
    padding: 1rem;
  }
}
</style>