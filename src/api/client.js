import axios from 'axios';

// Production backend (Azure App Service). Override with VITE_API_BASE_URL in .env for local/dev.
const PRODUCTION_API_BASE_URL =
  'https://voiceagent-cxhkdsdcfcbkbcg2.centralindia-01.azurewebsites.net';

function resolveApiBaseUrl() {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL;
  }
  if (import.meta.env.DEV) {
    return 'http://localhost:8000';
  }
  return PRODUCTION_API_BASE_URL;
}

// In dev, Vite proxies /api → http://localhost:8000 when using relative URLs.
// EventSource cannot use the Vite proxy reliably — use API_BASE_URL for SSE.
export const API_BASE_URL = resolveApiBaseUrl();

const BASE_URL = resolveApiBaseUrl();

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Suppress 404s — hooks handle "not found" gracefully (return null / empty state).
    // Only log unexpected errors so the console stays clean.
    const status = err.response?.status;
    const isTimeout = err.code === 'ECONNABORTED' || err.message?.includes('timeout');
    if (status !== 404 && !isTimeout) {
      console.error('[API Error]', err.config?.url, status, err.message);
    }
    return Promise.reject(err);
  }
);

export default api;
