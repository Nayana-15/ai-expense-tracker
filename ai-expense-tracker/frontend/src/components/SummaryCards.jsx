/**
 * components/SummaryCards.jsx
 * ----------------------------
 * Shows key financial metrics as stat cards at top of dashboard.
 */

const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Transport: '#3b82f6',
  Entertainment: '#8b5cf6',
  Shopping: '#ec4899',
  Health: '#10b981',
  Utilities: '#14b8a6',
  Other: '#94a3b8',
};

function StatCard({ icon, label, value, sub, color = '#3b82f6', trend }) {
  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100,
        background: color,
        opacity: 0.06,
        borderRadius: '50%',
        filter: 'blur(20px)',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {label}
          </p>
          <p style={{
            fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.03em',
            color: '#e2e8f0', marginTop: 4, fontFamily: 'DM Mono, monospace'
          }}>
            {value}
          </p>
          {sub && (
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>{sub}</p>
          )}
          {trend && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              fontSize: '0.75rem', fontWeight: 500,
              color: trend.up ? '#10b981' : '#f43f5e',
              marginTop: 6,
            }}>
              {trend.up ? '↑' : '↓'} {Math.abs(trend.value)}% vs last month
            </span>
          )}
        </div>
        <div style={{
          width: 44, height: 44,
          background: `${color}18`,
          border: `1px solid ${color}30`,
          borderRadius: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, flexShrink: 0,
        }}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function SummaryCards({ summary }) {
  if (!summary) return null;

  const topCategory = summary.category_breakdown
    ? Object.entries(summary.category_breakdown).sort((a, b) => b[1] - a[1])[0]
    : null;

  const monthTrend = summary.last_month > 0
    ? {
        up: summary.this_month > summary.last_month,
        value: Math.abs(((summary.this_month - summary.last_month) / summary.last_month) * 100).toFixed(1)
      }
    : null;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: 16,
    }}>
      <StatCard
        icon="₹"
        label="Total Spending"
        value={`₹${summary.total_spending?.toLocaleString('en-IN')}`}
        sub={`${summary.expense_count} transactions`}
        color="#3b82f6"
      />
      <StatCard
        icon="📅"
        label="This Month"
        value={`₹${summary.this_month?.toLocaleString('en-IN')}`}
        sub="Current month"
        color="#8b5cf6"
        trend={monthTrend}
      />
      <StatCard
        icon="📊"
        label="Avg per Expense"
        value={`₹${summary.average_expense?.toLocaleString('en-IN')}`}
        sub="Per transaction"
        color="#14b8a6"
      />
      {topCategory && (
        <StatCard
          icon="🔥"
          label="Top Category"
          value={topCategory[0]}
          sub={`₹${topCategory[1].toLocaleString('en-IN')} total`}
          color={CATEGORY_COLORS[topCategory[0]] || '#f59e0b'}
        />
      )}
    </div>
  );
}
