/**
 * src/App.jsx
 * ------------
 * Root component. Manages page routing between Dashboard and Add Expense.
 */

import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useExpenses } from './hooks/useExpenses';
import Dashboard from './pages/Dashboard';
import AddExpensePage from './pages/AddExpensePage';
import Navbar from './components/Navbar';
import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const { expenses, summary, insights, loading, error, handleAddExpense } = useExpenses();

  const handleAdd = async (formData) => {
    const success = await handleAddExpense(formData);
    if (success) setActivePage('dashboard');
  };

  return (
    <div className="app-root">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a2e',
            color: '#e2e8f0',
            border: '1px solid #334155',
            borderRadius: '12px',
          }
        }}
      />

      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        {activePage === 'dashboard' ? (
          <Dashboard
            expenses={expenses}
            summary={summary}
            insights={insights}
            loading={loading}
            error={error}
          />
        ) : (
          <AddExpensePage onAdd={handleAdd} />
        )}
      </main>
    </div>
  );
}
