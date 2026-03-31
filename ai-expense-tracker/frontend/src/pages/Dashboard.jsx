/**
 * pages/Dashboard.jsx
 * --------------------
 * Main dashboard page that assembles all components.
 */

import SummaryCards from '../components/SummaryCards';
import CategoryChart from '../components/CategoryChart';
import InsightsPanel from '../components/InsightsPanel';
import ExpenseTable from '../components/ExpenseTable';

export default function Dashboard({ expenses, summary, insights, loading, error }) {
  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <p>Loading your financial data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
        <h2 style={{ color: '#f43f5e', marginBottom: 8 }}>Backend Not Connected</h2>
        <p style={{ color: '#64748b', maxWidth: 400, margin: '0 auto' }}>
          Make sure your FastAPI backend is running on port 8000.
          <br /><code style={{ color: '#94a3b8' }}>uvicorn main:app --reload</code>
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Page header */}
      <div>
        <h1 style={{ marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          Your complete financial overview with AI-powered insights
        </p>
      </div>

      {/* Stat Cards */}
      <SummaryCards summary={summary} />

      {/* Chart + Insights side by side */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: 20,
      }}>
        <CategoryChart summary={summary} />
        <InsightsPanel insights={insights} />
      </div>

      {/* Expense Table */}
      <ExpenseTable expenses={expenses} />
    </div>
  );
}
