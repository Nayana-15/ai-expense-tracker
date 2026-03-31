/**
 * components/Navbar.jsx
 * ----------------------
 * Top navigation bar with page switcher.
 */

export default function Navbar({ activePage, setActivePage }) {
  return (
    <nav style={{
      background: 'rgba(17, 24, 39, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #1e293b',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 24px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>💰</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>
              ExpenseAI
            </div>
            <div style={{ fontSize: '0.7rem', color: '#64748b', lineHeight: 1 }}>
              Smart Expense Tracker
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: 4 }}>
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'add', label: '+ Add Expense' },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className="btn"
              style={{
                background: activePage === id
                  ? id === 'add' ? '#3b82f6' : 'rgba(59, 130, 246, 0.12)'
                  : 'transparent',
                color: activePage === id
                  ? id === 'add' ? 'white' : '#93c5fd'
                  : '#94a3b8',
                border: activePage === id && id !== 'add'
                  ? '1px solid rgba(59,130,246,0.3)'
                  : id === 'add' ? 'none' : '1px solid transparent',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
