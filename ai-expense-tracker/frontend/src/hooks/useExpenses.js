/**
 * src/hooks/useExpenses.js
 * -------------------------
 * Custom React hook to manage all expense-related state.
 *
 * Why a custom hook?
 * - Keeps components clean (no data-fetching logic inside UI code)
 * - Easy to reuse across multiple components
 * - One place to manage loading/error states
 */

import { useState, useEffect, useCallback } from 'react';
import { getExpenses, getSummary, getInsights, addExpense } from '../services/api';
import toast from 'react-hot-toast';

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all data from backend
  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch in parallel for speed
      const [expData, sumData, insData] = await Promise.all([
        getExpenses(),
        getSummary(),
        getInsights(),
      ]);
      setExpenses(expData);
      setSummary(sumData);
      setInsights(insData);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  // Run on component mount
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Add expense and refresh data
  const handleAddExpense = async (formData) => {
    try {
      await addExpense(formData);
      toast.success('Expense added!');
      await fetchAll(); // Refresh all data after adding
      return true;
    } catch (err) {
      toast.error(`Failed to add expense: ${err.message}`);
      return false;
    }
  };

  return {
    expenses,
    summary,
    insights,
    loading,
    error,
    refetch: fetchAll,
    handleAddExpense,
  };
}
