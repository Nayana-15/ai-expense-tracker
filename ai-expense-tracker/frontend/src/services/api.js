/**
 * src/services/api.js
 * --------------------
 * Centralized API layer using axios.
 * All backend calls live here — easy to update base URL for production.
 *
 * Rule: Components should never call fetch/axios directly.
 *       They call these functions instead.
 */

import axios from 'axios';

// Base URL — uses Vite proxy in dev, or set env variable for prod
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// ── Request interceptor: log every outgoing request in dev ────────────────────
api.interceptors.request.use((config) => {
  if (import.meta.env.DEV) {
    console.log(`→ ${config.method?.toUpperCase()} ${config.url}`);
  }
  return config;
});

// ── Response interceptor: normalize errors ────────────────────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.detail || error.message || 'Unknown error';
    return Promise.reject(new Error(message));
  }
);


// ── API Functions ──────────────────────────────────────────────────────────────

/**
 * Add a new expense
 * @param {Object} expense - { date, category, amount, description }
 */
export const addExpense = (expense) => api.post('/api/add-expense', expense);

/**
 * Get all expenses (newest first)
 * @param {string} category - Optional category filter
 */
export const getExpenses = (category = null) => {
  const params = category ? { category } : {};
  return api.get('/api/expenses', { params });
};

/**
 * Get spending summary (totals, category breakdown, etc.)
 */
export const getSummary = () => api.get('/api/summary');

/**
 * Get AI-powered insights
 */
export const getInsights = () => api.get('/api/insights');

/**
 * Get available categories
 */
export const getCategories = () => api.get('/api/categories');
