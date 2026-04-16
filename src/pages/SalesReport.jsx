import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const monthly = [
  { month: 'Jan', revenue: 42000, profit: 18000, expenses: 24000 },
  { month: 'Feb', revenue: 48000, profit: 21000, expenses: 27000 },
  { month: 'Mar', revenue: 45000, profit: 19500, expenses: 25500 },
  { month: 'Apr', revenue: 55000, profit: 25000, expenses: 30000 },
  { month: 'May', revenue: 52000, profit: 23000, expenses: 29000 },
  { month: 'Jun', revenue: 60000, profit: 28000, expenses: 32000 },
  { month: 'Jul', revenue: 58000, profit: 27000, expenses: 31000 },
  { month: 'Aug', revenue: 65000, profit: 31000, expenses: 34000 },
  { month: 'Sep', revenue: 62000, profit: 29000, expenses: 33000 },
  { month: 'Oct', revenue: 70000, profit: 34000, expenses: 36000 },
  { month: 'Nov', revenue: 75000, profit: 37000, expenses: 38000 },
  { month: 'Dec', revenue: 82000, profit: 41000, expenses: 41000 },
]

const categories = [
  { name: 'Electronics', value: 35, color: '#6C5CE7' },
  { name: 'Home & Living', value: 25, color: '#00b894' },
  { name: 'Beauty', value: 20, color: '#fd79a8' },
  { name: 'Sports', value: 12, color: '#fdcb6e' },
  { name: 'Others', value: 8, color: '#a29bfe' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'white', border: '1px solid #e8eaf0', borderRadius: 8, padding: '10px 14px', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <p style={{ fontWeight: 600, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <strong>${(p.value/1000).toFixed(1)}k</strong></p>
        ))}
      </div>
    )
  }
  return null
}

export default function SalesReport() {
  const totalRevenue = monthly.reduce((s, m) => s + m.revenue, 0)
  const totalProfit = monthly.reduce((s, m) => s + m.profit, 0)

  return (
    <div>
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {[
          { label: 'Annual Revenue', value: `$${(totalRevenue/1000).toFixed(0)}k`, change: '+18.5%', up: true },
          { label: 'Total Profit', value: `$${(totalProfit/1000).toFixed(0)}k`, change: '+12.3%', up: true },
          { label: 'Avg Order Value', value: '$186', change: '+5.2%', up: true },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change up">↑ {s.change} vs last year</div>
          </div>
        ))}
      </div>

      <div className="dashboard-row row-2" style={{ marginTop: 20 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Revenue vs Profit (2024)</div></div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthly} barSize={10} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="revenue" name="Revenue" fill="#6C5CE7" radius={[4,4,0,0]} />
              <Bar dataKey="profit" name="Profit" fill="#00b894" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Sales by Category</div></div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categories} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={false}>
                {categories.map((c, i) => <Cell key={i} fill={c.color} />)}
              </Pie>
              <Legend />
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-header"><div className="card-title">Expense Trend</div></div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#fd79a8" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
