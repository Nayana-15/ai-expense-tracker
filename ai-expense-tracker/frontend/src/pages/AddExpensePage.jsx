/**
 * pages/AddExpensePage.jsx
 * -------------------------
 * Form page to add a new expense.
 * Handles validation client-side before sending to API.
 */

import { useState, useEffect } from 'react';
import { getCategories } from '../services/api';

const DEFAULT_CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Utilities', 'Other'];

const CATEGORY_ICONS = {
  Food: '🍽️', Transport: '🚗', Entertainment: '🎬',
  Shopping: '🛍️', Health: '💊', Utilities: '⚡', Other: '📦',
};

export default function AddExpensePage({ onAdd }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0], // today
    category: 'Food',
    amount: '',
    description: '',
  });
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Load categories from backend
  useEffect(() => {
    getCategories()
      .then(data => setCategories(data.categories || DEFAULT_CATEGORIES))
      .catch(() => setCategories(DEFAULT_CATEGORIES));
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.date) errs.date = 'Date is required';
    if (!form.category) errs.category = 'Category is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      errs.amount = 'Enter a valid amount greater than 0';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await onAdd({ ...form, amount: parseFloat(form.amount) });
    setSubmitting(false);
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const inputStyle = (field) => ({
    background: '#0d1526',
    borderColor: errors[field] ? '#f43f5e' : undefined,
  });

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ marginBottom: 4 }}>Add Expense</h1>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          Record a new expense to track your spending
        </p>
      </div>

      {/* Quick category picker */}
      <div className="card" style={{ marginBottom: 20, padding: 20 }}>
        <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
          Quick Select Category
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {DEFAULT_CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => handleChange('category', cat)}
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                border: `1px solid ${form.category === cat ? 'rgba(59,130,246,0.5)' : '#1e293b'}`,
                background: form.category === cat ? 'rgba(59,130,246,0.15)' : '#111827',
                color: form.category === cat ? '#93c5fd' : '#64748b',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontFamily: 'Sora, sans-serif',
                transition: 'all 0.15s',
                display: 'flex', alignItems: 'center', gap: 6,
              }}
            >
              {CATEGORY_ICONS[cat] || '📦'} {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Form */}
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Date */}
          <div>
            <label style={labelStyle}>Date</label>
            <input
              type="date"
              className="input"
              value={form.date}
              onChange={e => handleChange('date', e.target.value)}
              style={inputStyle('date')}
            />
            {errors.date && <p style={errStyle}>{errors.date}</p>}
          </div>

          {/* Category */}
          <div>
            <label style={labelStyle}>Category</label>
            <select
              className="input"
              value={form.category}
              onChange={e => handleChange('category', e.target.value)}
              style={inputStyle('category')}
            >
              {categories.map(c => (
                <option key={c} value={c}>{CATEGORY_ICONS[c] || '📦'} {c}</option>
              ))}
            </select>
            {errors.category && <p style={errStyle}>{errors.category}</p>}
          </div>

          {/* Amount */}
          <div>
            <label style={labelStyle}>Amount (₹)</label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                color: '#64748b', fontFamily: 'DM Mono, monospace', fontSize: '1rem',
              }}>₹</span>
              <input
                type="number"
                className="input"
                placeholder="0.00"
                value={form.amount}
                onChange={e => handleChange('amount', e.target.value)}
                min="0"
                step="0.01"
                style={{ ...inputStyle('amount'), paddingLeft: 32, fontFamily: 'DM Mono, monospace', fontSize: '1.1rem' }}
              />
            </div>
            {errors.amount && <p style={errStyle}>{errors.amount}</p>}
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>
              Description <span style={{ color: '#475569', fontWeight: 400 }}>(optional)</span>
            </label>
            <input
              type="text"
              className="input"
              placeholder="e.g. Grocery run at D-Mart"
              value={form.description}
              onChange={e => handleChange('description', e.target.value)}
              maxLength={200}
            />
          </div>

          {/* Preview */}
          {form.amount && Number(form.amount) > 0 && (
            <div style={{
              background: 'rgba(59,130,246,0.07)',
              border: '1px solid rgba(59,130,246,0.2)',
              borderRadius: 10, padding: '12px 16px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                <strong style={{ color: '#e2e8f0' }}>{form.category}</strong>
                {' · '}{form.date}
              </div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontWeight: 700, color: '#60a5fa', fontSize: '1.1rem' }}>
                ₹{Number(form.amount).toLocaleString('en-IN')}
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary"
            style={{ justifyContent: 'center', padding: '13px', fontSize: '0.9375rem', opacity: submitting ? 0.7 : 1 }}
          >
            {submitting ? '⏳ Saving...' : '✓ Save Expense'}
          </button>
        </form>
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  marginBottom: 8,
  fontSize: '0.8rem',
  fontWeight: 600,
  color: '#94a3b8',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

const errStyle = {
  color: '#f43f5e',
  fontSize: '0.78rem',
  marginTop: 6,
};
