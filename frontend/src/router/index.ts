import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import LoginView from '@/views/LoginView.vue';
import DashboardView from '@/views/DashboardView.vue';
import AssetsView from '@/views/AssetsView.vue';
import ServicesView from '@/views/ServicesView.vue';
import ContractsView from '@/views/ContractsView.vue';
import CustomersView from '@/views/CustomersView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', name: 'login', component: LoginView, meta: { public: true } },
    {
      path: '/',
      name: 'home',
      component: () => import('@/components/AppLayout.vue'),
      children: [
        { path: '', name: 'dashboard', component: DashboardView },
        { path: 'assets', name: 'assets', component: () => import('@/views/AssetsView.vue') },
        { path: 'services', name: 'services', component: () => import('@/views/ServicesView.vue') },
        { path: 'contracts', name: 'contracts', component: () => import('@/views/ContractsView.vue') },
        { path: 'customers', name: 'customers', component: () => import('@/views/CustomersView.vue') },
      ],
    },
  ],
});

router.beforeEach((to, _from) => {
  const auth = useAuthStore();
  if (to.meta.public) return true;
  if (!auth.user) return { name: 'login' };
  return true;
});

export default router;