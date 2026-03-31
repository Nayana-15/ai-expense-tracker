/**
 * components/ExpenseTable.jsx
 * ----------------------------
 * Sortable, filterable table of all expenses.
 */

import { useState } from 'react';

const CATEGORY_COLORS = {
  Food: { bg: 'rgba(245, 158, 11, 0.12)', text: '#fbbf24', border: 'rgba(245,158,11,0.25)' },
  Transport: { bg: 'rgba(59, 130, 246, 0.12)', text: '#60a5fa', border: 'rgba(59,130,246,0.25)' },
  Entertainment: { bg: 'rgba(139, 92, 246, 0.12)', text: '#a78bfa', border: 'rgba(139,92,246,0.25)' },
  Shopping: { bg: 'rgba(236, 72, 153, 0.12)', text: '#f472b6', border: 'rgba(236,72,153,0.25)' },
  Health: { bg: 'rgba(16, 185, 129, 0.12)', text: '#34d399', border: 'rgba(16,185,129,0.25)' },
  Utilities: { bg: 'rgba(20, 184, 166, 0.12)', text: '#2dd4bf', border: 'rgba(20,184,166,0.25)' },
};

const DEFAULT_COLOR = { bg: 'rgba(148, 163, 184, 0.1)', text: '#94a3b8', border: 'rgba(148,163,184,0.2)' };

function CategoryBadge({ category }) {
  const c = CATEGORY_COLORS[category] || DEFAULT_COLOR;
  return (
    <span style={{
      background: c.bg, color: c.text,
      border: `1px solid ${c.border}`,
      borderRadius: 999, padding: '2px 10px',
      fontSize: '0.75rem', fontWeight: 500,
    }}>
      {category}
    </span>
  );
}

export default function ExpenseTable({ expenses }) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');

  if (!expenses?.length) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '48px 24px', color: '#64748b' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
        <p style={{ fontWeight: 600, color: '#94a3b8' }}>No expenses yet</p>
        <p style={{ fontSize: '0.875rem', marginTop: 4 }}>Click "+ Add Expense" to get started</p>
      </div>
    );
  }

  const categories = ['All', ...new Set(expenses.map(e => e.category))];

  const filtered = expenses.filter(e => {
    const matchSearch = e.description?.toLowerCase().includes(search.toLowerCase())
      || e.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'All' || e.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '20px 24px', borderBottom: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <h3 style={{ margin: 0 }}>All Expenses
            <span style={{ color: '#64748b', fontWeight: 400, fontSize: '0.875rem', marginLeft: 8 }}>
              ({filtered.length} records)
            </span>
          </h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              className="input"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: 180, padding: '7px 12px', fontSize: '0.85rem' }}
            />
            <select
              className="input"
              value={filterCat}
              onChange={e => setFilterCat(e.target.value)}
              style={{ width: 140, padding: '7px 12px', fontSize: '0.85rem' }}
            >
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b' }}>
              {['Date', 'Category', 'Description', 'Amount'].map(h => (
                <th key={h} style={{
                  padding: '10px 24px',
                  textAlign: h === 'Amount' ? 'right' : 'left',
                  fontSize: '0.72rem', color: '#475569',
                  fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
                  background: '#0d1526',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((expense, i) => (
              <tr key={expense.id}
                style={{
                  borderBottom: '1px solid #1e293b',
                  background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#1a2235'}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)'}
              >
                <td style={{ padding: '13px 24px', color: '#94a3b8', fontSize: '0.875rem', fontFamily: 'DM Mono, monospace' }}>
                  {expense.date}
                </td>
                <td style={{ padding: '13px 24px' }}>
                  <CategoryBadge category={expense.category} />
                </td>
                <td style={{ padding: '13px 24px', color: '#94a3b8', fontSize: '0.875rem' }}>
                  {expense.description || <span style={{ color: '#334155' }}>—</span>}
                </td>
                <td style={{ padding: '13px 24px', textAlign: 'right', fontWeight: 600, fontFamily: 'DM Mono, monospace', color: '#e2e8f0' }}>
                  ₹{Number(expense.amount).toLocaleString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
