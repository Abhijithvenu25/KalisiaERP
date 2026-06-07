# HVAC ERP Frontend

Vue.js frontend for the HVAC ERP system, connecting to ERPNext as the backend.

## Tech Stack

- Vue 3.5.32 with Composition API (`<script setup>`)
- TypeScript
- Pinia 3.0.4 for state management
- Vue Router 5.0.4
- Axios for HTTP requests
- Vite 8 as build tool

## Project Structure

```
src/
├── api/           # API client modules
│   ├── auth.ts   # Login/logout
│   ├── assets.ts
│   ├── amc.ts   # AMC contracts
│   ├── customers.ts
│   ├── service.ts
│   ├── client.ts # Axios instance with interceptors
│   └── types.ts  # TypeScript interfaces
├── stores/       # Pinia stores
│   ├── auth.ts
│   ├── assets.ts
│   ├── amc.ts
│   ├── customers.ts
│   └── services.ts
├── views/         # Page components
│   ├── LoginView.vue
│   ├── DashboardView.vue
│   ├── AssetsView.vue
│   ├── ServicesView.vue
│   ├── ContractsView.vue
│   └── CustomersView.vue
├── components/    # Reusable components
│   └── AppLayout.vue
├── router/        # Route definitions
│   └── index.ts
└── App.vue
```

## Setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Create `.env.development` (or copy from `.env.development.example`):
   ```bash
   VITE_ERP_API_URL=http://localhost:8080/api
   ```

3. Start dev server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:5173

## Login

Use ERPNext credentials:
- Username: `Administrator` (or your ERPNext user)
- Password: `admin` (or your ERPNext password)

## API Endpoints

The frontend connects to ERPNext via method-based REST API:

| Entity | Create | Read | Update | Delete |
|--------|--------|------|--------|--------|
| HVAC AC Asset | `HVAC AC Asset.create` | `HVAC AC Asset.get_all` | `HVAC AC Asset.update` | `HVAC AC Asset.delete` |
| HVAC Service Report | `HVAC Service Report.create` | `HVAC Service Report.get_all` | `HVAC Service Report.update` | `HVAC Service Report.delete` |
| HVAC AMC Contract | `HVAC AMC Contract.create` | `HVAC AMC Contract.get_all` | `HVAC AMC Contract.update` | `HVAC AMC Contract.delete` |
| Customer | `Customer.insert` | `Customer.get_all` | `Customer.update` | - |

## Features

- **Login**: Authenticate against ERPNext, credentials stored in localStorage
- **Dashboard**: Overview stats (assets, services, contracts, customers), recent activity
- **Assets**: CRUD for HVAC AC Asset records
- **Services**: CRUD for HVAC Service Report records
- **Contracts**: CRUD for HVAC AMC Contract records
- **Customers**: CRUD for Customer records
- **Auto-retry**: 401/403 responses automatically attempt re-login

## Notes

- The API client uses `withCredentials: true` for session cookies
- Axios interceptor handles auto-relogin on auth failures
- All stores use Pinia setup function syntax