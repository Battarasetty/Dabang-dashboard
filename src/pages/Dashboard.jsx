import { Download, TrendingUp, TrendingDown, ShoppingBag, Users, Package, DollarSign } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import './Dashboard.css'

const revenueData = [
  { day: 'Mon', online: 18000, offline: 12000 },
  { day: 'Tue', online: 22000, offline: 15000 },
  { day: 'Wed', online: 19000, offline: 13000 },
  { day: 'Thu', online: 25000, offline: 18000 },
  { day: 'Fri', online: 21000, offline: 14000 },
  { day: 'Sat', online: 28000, offline: 20000 },
  { day: 'Sun', online: 24000, offline: 16000 },
]

const visitorData = [
  { month: 'Jan', loyal: 280, new: 220, unique: 180 },
  { month: 'Feb', loyal: 300, new: 250, unique: 200 },
  { month: 'Mar', loyal: 260, new: 230, unique: 190 },
  { month: 'Apr', loyal: 320, new: 280, unique: 240 },
  { month: 'May', loyal: 290, new: 260, unique: 210 },
  { month: 'Jun', loyal: 350, new: 310, unique: 270 },
  { month: 'Jul', loyal: 380, new: 340, unique: 290 },
  { month: 'Aug', loyal: 360, new: 320, unique: 270 },
  { month: 'Sep', loyal: 310, new: 280, unique: 230 },
  { month: 'Oct', loyal: 340, new: 300, unique: 260 },
  { month: 'Nov', loyal: 370, new: 330, unique: 280 },
  { month: 'Dec', loyal: 400, new: 360, unique: 310 },
]

const satisfactionData = [
  { month: 'Jan', last: 70, current: 60 },
  { month: 'Feb', last: 65, current: 72 },
  { month: 'Mar', last: 80, current: 68 },
  { month: 'Apr', last: 60, current: 85 },
  { month: 'May', last: 75, current: 78 },
  { month: 'Jun', last: 70, current: 90 },
]

const targetData = [
  { month: 'Jan', reality: 8000, target: 10000 },
  { month: 'Feb', reality: 9500, target: 11000 },
  { month: 'Mar', reality: 8800, target: 10500 },
  { month: 'Apr', reality: 11000, target: 12000 },
  { month: 'May', reality: 9800, target: 11500 },
  { month: 'Jun', reality: 10500, target: 12500 },
  { month: 'Jul', reality: 11823, target: 12123 },
]

const volumeData = [
  { name: 'Q1', volume: 800, services: 400 },
  { name: 'Q2', volume: 950, services: 550 },
  { name: 'Q3', volume: 1100, services: 600 },
  { name: 'Q4', volume: 1135, services: 635 },
]

const topProducts = [
  { rank: '01', name: 'Home Decor Range', popularity: 45, color: '#6C5CE7' },
  { rank: '02', name: 'Disney Princess Pink Bag III', popularity: 29, color: '#00b894' },
  { rank: '03', name: 'Bathroom Essentials', popularity: 18, color: '#a29bfe' },
  { rank: '04', name: 'Apple Smartwatches', popularity: 25, color: '#fdcb6e' },
]

const stats = [
  { label: 'Total Sales', value: '$1k', change: '+8%', up: true, icon: DollarSign, bg: '#fff0f5', color: '#fd79a8' },
  { label: 'Total Order', value: '300', change: '+5%', up: true, icon: ShoppingBag, bg: '#fff8e7', color: '#fdcb6e' },
  { label: 'Product Sold', value: '5', change: '+1.2%', up: true, icon: Package, bg: '#e8f8f5', color: '#00b894' },
  { label: 'New Customers', value: '8', change: '0.5%', up: false, icon: Users, bg: '#f0eeff', color: '#6C5CE7' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'white', border: '1px solid #e8eaf0', borderRadius: 8, padding: '10px 14px', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <p style={{ fontWeight: 600, marginBottom: 6, color: '#1a1d2e' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <strong>{typeof p.value === 'number' && p.value > 999 ? `$${(p.value/1000).toFixed(1)}k` : p.value}</strong></p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  return (
    <div className="dashboard">
      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg }}>
              <s.icon size={18} color={s.color} />
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-change ${s.up ? 'up' : 'down'}`}>
              {s.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {s.change} from yesterday
            </div>
          </div>
        ))}
      </div>

      {/* Sales Summary + Visitor Insights */}
      <div className="dashboard-row row-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Today's Sales</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Sales Summary</div>
            </div>
            <button className="btn btn-outline btn-sm">
              <Download size={13} /> Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} barSize={8} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="online" name="Online Sales" fill="#6C5CE7" radius={[4,4,0,0]} />
              <Bar dataKey="offline" name="Offline Sales" fill="#00b894" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Visitor Insights</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={visitorData}>
              <defs>
                <linearGradient id="loyalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fd79a8" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#fd79a8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="uniqueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fdcb6e" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#fdcb6e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="loyal" name="Loyal Customers" stroke="#6C5CE7" strokeWidth={2} fill="url(#loyalGrad)" dot={false} />
              <Area type="monotone" dataKey="new" name="New Customers" stroke="#fd79a8" strokeWidth={2} fill="url(#newGrad)" dot={false} />
              <Area type="monotone" dataKey="unique" name="Unique Customers" stroke="#fdcb6e" strokeWidth={2} fill="url(#uniqueGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Total Revenue + Customer Satisfaction + Target vs Reality */}
      <div className="dashboard-row row-3">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Total Revenue</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={revenueData} barSize={10} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="online" name="Online" fill="#6C5CE7" radius={[4,4,0,0]} />
              <Bar dataKey="offline" name="Offline" fill="#00b894" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Customer Satisfaction</div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={satisfactionData}>
              <defs>
                <linearGradient id="lastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="curGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00b894" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00b894" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="last" name="Last Month" stroke="#6C5CE7" strokeWidth={2} fill="url(#lastGrad)" dot={false} />
              <Area type="monotone" dataKey="current" name="This Month" stroke="#00b894" strokeWidth={2} fill="url(#curGrad)" dot={{ r: 4, fill: '#00b894' }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="satisfaction-footer">
            <div className="sat-item"><span className="sat-dot" style={{ background: '#6C5CE7' }} />Last Month <strong>$3,004</strong></div>
            <div className="sat-item"><span className="sat-dot" style={{ background: '#00b894' }} />This Month <strong>$4,504</strong></div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Target vs Reality</div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={targetData} barSize={8} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="reality" name="Reality Sales" fill="#00b894" radius={[4,4,0,0]} />
              <Bar dataKey="target" name="Target Sales" fill="#fdcb6e" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="target-footer">
            <div className="target-item">
              <span className="target-dot" style={{ background: '#00b894' }} />
              <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Reality Sales</div><strong>11,823</strong></div>
            </div>
            <div className="target-item">
              <span className="target-dot" style={{ background: '#fdcb6e' }} />
              <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Target Sales</div><strong>12,123</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products + Sales Mapping + Volume */}
      <div className="dashboard-row row-3">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Top Products</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Popularity</th>
                <th>Sales</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{p.rank}</td>
                  <td style={{ fontWeight: 500 }}>{p.name}</td>
                  <td style={{ width: 120 }}>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${p.popularity}%`, background: p.color }} />
                    </div>
                  </td>
                  <td>
                    <span className="badge" style={{ background: `${p.color}18`, color: p.color }}>{p.popularity}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Sales Mapping by Country</div>
          </div>
          <div className="world-map-placeholder">
            <svg viewBox="0 0 600 320" style={{ width: '100%', height: '200px' }}>
              <rect width="600" height="320" fill="#f7f8fc" rx="8" />
              {/* Simplified world map blobs */}
              <ellipse cx="130" cy="140" rx="70" ry="50" fill="#e0d9ff" opacity="0.8" />
              <ellipse cx="180" cy="200" rx="55" ry="65" fill="#6C5CE7" opacity="0.7" />
              <ellipse cx="290" cy="120" rx="40" ry="30" fill="#00b894" opacity="0.7" />
              <ellipse cx="310" cy="160" rx="35" ry="55" fill="#fdcb6e" opacity="0.6" />
              <ellipse cx="420" cy="130" rx="85" ry="45" fill="#a29bfe" opacity="0.6" />
              <ellipse cx="480" cy="190" rx="30" ry="40" fill="#fd79a8" opacity="0.5" />
              <ellipse cx="520" cy="140" rx="25" ry="20" fill="#0984e3" opacity="0.5" />
              <text x="50" y="310" fill="#9ca3af" fontSize="10">© Dabang Analytics 2024</text>
            </svg>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Volume vs Service Level</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={volumeData} barSize={18} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="volume" name="Volume" fill="#6C5CE7" radius={[4,4,0,0]} />
              <Bar dataKey="services" name="Services" fill="#00b894" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="volume-footer">
            <div className="sat-item"><span className="sat-dot" style={{ background: '#6C5CE7' }} />Volume <strong>1,135</strong></div>
            <div className="sat-item"><span className="sat-dot" style={{ background: '#00b894' }} />Services <strong>635</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}
