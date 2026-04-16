import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const leaders = [
  { rank: 1, name: 'Sarah Johnson', dept: 'Electronics', sales: 42580, target: 40000, badge: '🥇' },
  { rank: 2, name: 'Mike Peters', dept: 'Home & Living', sales: 38920, target: 38000, badge: '🥈' },
  { rank: 3, name: 'Emma Wilson', dept: 'Beauty', sales: 35400, target: 36000, badge: '🥉' },
  { rank: 4, name: 'James Brown', dept: 'Sports', sales: 31000, target: 30000, badge: null },
  { rank: 5, name: 'Lisa Chen', dept: 'Kitchen', sales: 28750, target: 29000, badge: null },
  { rank: 6, name: 'Tom Harris', dept: 'Electronics', sales: 26300, target: 28000, badge: null },
  { rank: 7, name: 'Anna Smith', dept: 'Beauty', sales: 24800, target: 25000, badge: null },
  { rank: 8, name: 'David Kim', dept: 'Home & Living', sales: 22100, target: 22000, badge: null },
]

export default function Leaderboard() {
  return (
    <div>
      <div className="dashboard-row row-3" style={{ marginBottom: 20 }}>
        {leaders.slice(0,3).map((l, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: 24, border: i === 0 ? '2px solid var(--primary)' : undefined }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>{l.badge}</div>
            <div className="avatar-initials" style={{ width: 52, height: 52, fontSize: 16, margin: '0 auto 12px' }}>
              {l.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{l.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>{l.dept}</div>
            <div style={{ fontWeight: 700, fontSize: 22, color: 'var(--primary)' }}>${l.sales.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Target: ${l.target.toLocaleString()}</div>
            <div style={{ marginTop: 12 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${Math.min(100, (l.sales/l.target)*100).toFixed(0)}%` }} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{((l.sales/l.target)*100).toFixed(0)}% of target</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Full Leaderboard</div></div>
        <table className="data-table">
          <thead>
            <tr><th>Rank</th><th>Sales Rep</th><th>Department</th><th>Sales</th><th>Target</th><th>Achievement</th><th>Trend</th></tr>
          </thead>
          <tbody>
            {leaders.map((l, i) => {
              const pct = ((l.sales / l.target) * 100).toFixed(0)
              const over = l.sales >= l.target
              return (
                <tr key={i}>
                  <td style={{ fontWeight: 700 }}>{l.badge || `#${l.rank}`}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar-initials" style={{ width: 30, height: 30, fontSize: 11 }}>{l.name.split(' ').map(n => n[0]).join('')}</div>
                      <span style={{ fontWeight: 500 }}>{l.name}</span>
                    </div>
                  </td>
                  <td>{l.dept}</td>
                  <td style={{ fontWeight: 600 }}>${l.sales.toLocaleString()}</td>
                  <td style={{ color: 'var(--text-muted)' }}>${l.target.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80 }}>
                        <div className="progress-fill" style={{ width: `${Math.min(100, pct)}%`, background: over ? 'var(--success)' : 'var(--warning)' }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: over ? 'var(--success)' : '#b7860b' }}>{pct}%</span>
                    </div>
                  </td>
                  <td>
                    {over ? <TrendingUp size={16} color="var(--success)" /> : <TrendingDown size={16} color="var(--danger)" />}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
