<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();
const username = ref('');
const password = ref('');

const isLoggedIn = computed(() => !!authStore.user);

const handleLogin = async () => {
  try {
    await authStore.login(username.value, password.value);
    // Redirect to dashboard after successful login
    if (authStore.user) {
      router.push('/');
    }
  } catch (error) {
    // Error is already displayed in the template
    console.error('Login failed:', error);
  }
};

// Redirect if already logged in
if (isLoggedIn.value) {
  router.push('/');
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <h1>HVAC Management</h1>
      <p>Sign in to access the ERP system</p>

      <div class="form-group">
        <label>Username:</label>
        <input
          v-model="username"
          type="text"
          placeholder="Enter your username"
        />
      </div>

      <div class="form-group">
        <label>Password:</label>
        <input
          v-model="password"
          type="password"
          placeholder="Enter your password"
        />
      </div>

      <button
        @click="handleLogin"
        :disabled="authStore.loading"
        class="login-button"
      >
        {{ authStore.loading ? 'Logging in...' : 'Login' }}
      </button>

      <div v-if="authStore.error" class="error-message">
        {{ authStore.error }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.login-card {
  background: white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  transition: transform 0.3s ease;
}

.login-card:hover {
  transform: translateY(-5px);
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
  font-weight: 700;
}

p {
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.form-group {
  margin-bottom: 1.75rem;
}

label {
  display: block;
  margin-bottom: 0.75rem;
  color: #333;
  font-weight: 600;
  font-size: 1rem;
}

input {
  width: 100%;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.login-button {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  margin-bottom: 1rem;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

.login-button:disabled {
  background: #cbd5e0;
  cursor: not allowed;
  transform: none;
  box-shadow: none;
}

.error-message {
  color: #e53e3e;
  margin-top: 1rem;
  text-align: center;
  font-weight: 500;
  padding: 0.75rem;
  background: #fed7d7;
  border-radius: 8px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .login-container {
    padding: 1rem;
  }

  .login-card {
    padding: 2rem;
    max-width: 100%;
  }

  h1 {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .login-card {
    padding: 1.5rem;
  }

  .login-button {
    padding: 0.875rem;
    font-size: 1rem;
  }
}
</style>