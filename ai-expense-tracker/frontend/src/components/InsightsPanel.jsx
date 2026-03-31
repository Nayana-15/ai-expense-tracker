/**
 * components/InsightsPanel.jsx
 * ------------------------------
 * Displays AI-generated insights, suggestions, and anomalies.
 * This is the "AI" section of the dashboard.
 */

function InsightRow({ text, type }) {
  const styles = {
    insight: { bg: 'rgba(59, 130, 246, 0.08)', border: 'rgba(59, 130, 246, 0.2)', dot: '#3b82f6' },
    suggestion: { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.2)', dot: '#10b981' },
    anomaly: { bg: 'rgba(244, 63, 94, 0.08)', border: 'rgba(244, 63, 94, 0.2)', dot: '#f43f5e' },
  }[type] || styles.insight;

  return (
    <div style={{
      background: styles.bg,
      border: `1px solid ${styles.border}`,
      borderRadius: 10,
      padding: '12px 14px',
      fontSize: '0.875rem',
      color: '#cbd5e1',
      lineHeight: 1.5,
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
    }}>
      <div style={{
        width: 6, height: 6, borderRadius: '50%',
        background: styles.dot, flexShrink: 0, marginTop: 7
      }} />
      {/* Replace **bold** with <strong> */}
      <span dangerouslySetInnerHTML={{
        __html: text.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e2e8f0">$1</strong>')
      }} />
    </div>
  );
}

export default function InsightsPanel({ insights }) {
  if (!insights) return null;

  return (
    <div className="card">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: 10,
          width: 38, height: 38,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
        }}>🤖</div>
        <div>
          <h3 style={{ margin: 0 }}>AI Insights</h3>
          <p style={{ color: '#64748b', fontSize: '0.78rem', margin: 0 }}>
            Powered by Pandas analytics
          </p>
        </div>
        <span style={{
          marginLeft: 'auto',
          background: 'rgba(139,92,246,0.15)',
          border: '1px solid rgba(139,92,246,0.3)',
          color: '#a78bfa',
          borderRadius: 999,
          padding: '2px 10px',
          fontSize: '0.7rem',
          fontWeight: 600,
        }}>LIVE</span>
      </div>

      {/* Insights */}
      {insights.insights?.length > 0 && (
        <section style={{ marginBottom: 16 }}>
          <p style={{ fontSize: '0.72rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, fontWeight: 600 }}>
            📊 Analysis
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {insights.insights.map((text, i) => (
              <InsightRow key={i} text={text} type="insight" />
            ))}
          </div>
        </section>
      )}

      {/* Anomalies */}
      {insights.anomalies?.length > 0 && (
        <section style={{ marginBottom: 16 }}>
          <p style={{ fontSize: '0.72rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, fontWeight: 600 }}>
            ⚠️ Anomalies Detected
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {insights.anomalies.map((text, i) => (
              <InsightRow key={i} text={text} type="anomaly" />
            ))}
          </div>
        </section>
      )}

      {/* Suggestions */}
      {insights.suggestions?.length > 0 && (
        <section>
          <p style={{ fontSize: '0.72rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, fontWeight: 600 }}>
            💡 Suggestions
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {insights.suggestions.map((text, i) => (
              <InsightRow key={i} text={text} type="suggestion" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
