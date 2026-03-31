/**
 * components/CategoryChart.jsx
 * ------------------------------
 * Pie + Bar chart for category-wise spending.
 * Uses Recharts (no extra install needed beyond package.json).
 */

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import { useState } from 'react';

const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#f43f5e', '#14b8a6', '#ec4899', '#6366f1'];

// Custom tooltip for charts
const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: '#1e293b',
        border: '1px solid #334155',
        borderRadius: 8,
        padding: '10px 14px',
      }}>
        <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: 2 }}>{payload[0].name}</p>
        <p style={{ color: '#e2e8f0', fontWeight: 600, fontFamily: 'DM Mono, monospace' }}>
          ₹{Number(payload[0].value).toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
};

export default function CategoryChart({ summary }) {
  const [chartType, setChartType] = useState('pie');

  if (!summary?.category_breakdown) return null;

  const data = Object.entries(summary.category_breakdown)
    .map(([name, value]) => ({ name, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h3>Spending by Category</h3>
        <div style={{ display: 'flex', gap: 6 }}>
          {['pie', 'bar'].map(type => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className="btn"
              style={{
                padding: '5px 14px',
                fontSize: '0.78rem',
                background: chartType === type ? 'rgba(59,130,246,0.15)' : 'transparent',
                color: chartType === type ? '#93c5fd' : '#64748b',
                border: chartType === type ? '1px solid rgba(59,130,246,0.3)' : '1px solid #1e293b',
              }}
            >
              {type === 'pie' ? '🥧 Pie' : '📊 Bar'}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        {chartType === 'pie' ? (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={110}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (
                <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{value}</span>
              )}
            />
          </PieChart>
        ) : (
          <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: '#1e293b' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'DM Mono' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
