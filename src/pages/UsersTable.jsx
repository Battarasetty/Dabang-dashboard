import { useState, useEffect } from 'react'
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Users, AlertCircle } from 'lucide-react'

export default function UsersTable() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [sortDir, setSortDir] = useState(null) // null | 'asc' | 'desc'
  const [cityFilter, setCityFilter] = useState('All')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`)
        return res.json()
      })
      .then(json => {
        setData(json)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const cities = ['All', ...Array.from(new Set(data.map(u => u.address.city))).sort()]

  let filtered = data.filter(u => {
    const q = search.toLowerCase()
    const matchSearch = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    const matchCity = cityFilter === 'All' || u.address.city === cityFilter
    return matchSearch && matchCity
  })

  if (sortDir === 'asc') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  if (sortDir === 'desc') filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name))

  const toggleSort = () => {
    if (sortDir === null) setSortDir('asc')
    else if (sortDir === 'asc') setSortDir('desc')
    else setSortDir(null)
  }

  const SortIcon = () => {
    if (sortDir === 'asc') return <ArrowUp size={13} />
    if (sortDir === 'desc') return <ArrowDown size={13} />
    return <ArrowUpDown size={13} />
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div className="spinner" />
        <p style={{ marginTop: 16, color: 'var(--text-muted)', fontSize: 14 }}>Loading users...</p>
        <style>{`.spinner{width:36px;height:36px;border:3px solid var(--border);border-top-color:var(--primary);border-radius:50%;animation:spin 0.7s linear infinite;margin:0 auto}@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <AlertCircle size={36} color="var(--danger)" style={{ margin: '0 auto 12px' }} />
        <p style={{ fontWeight: 600, color: 'var(--danger)', marginBottom: 6 }}>Failed to load data</p>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{error}</p>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => window.location.reload()}>Retry</button>
      </div>
    )
  }

  return (
    <div>
      {/* Summary cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 20 }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--primary-soft)' }}><Users size={18} color="var(--primary)" /></div>
          <div className="stat-value">{data.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-soft)' }}><Users size={18} color="var(--success)" /></div>
          <div className="stat-value">{filtered.length}</div>
          <div className="stat-label">Showing</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--info-soft)' }}><Users size={18} color="var(--info)" /></div>
          <div className="stat-value">{cities.length - 1}</div>
          <div className="stat-label">Cities</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div className="card-title">Users Directory</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 34, paddingRight: 12, paddingTop: 8, paddingBottom: 8, border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', width: 220, color: 'var(--text)' }}
              />
            </div>

            {/* City filter */}
            <select
              value={cityFilter}
              onChange={e => setCityFilter(e.target.value)}
              style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', background: 'white', color: 'var(--text)', cursor: 'pointer' }}
            >
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>

            {/* Reset */}
            {(search || cityFilter !== 'All' || sortDir) && (
              <button className="btn btn-outline btn-sm" onClick={() => { setSearch(''); setCityFilter('All'); setSortDir(null) }}>
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 40 }}>#</th>
                <th>
                  <button
                    onClick={toggleSort}
                    style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 12, color: sortDir ? 'var(--primary)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: 0 }}
                  >
                    Name <SortIcon />
                  </button>
                </th>
                <th>Email</th>
                <th>Company Name</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No users match your search
                  </td>
                </tr>
              ) : (
                filtered.map((user, i) => (
                  <tr key={user.id}>
                    <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{i + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="avatar-initials" style={{ width: 32, height: 32, fontSize: 11, flexShrink: 0 }}>
                          {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span style={{ fontWeight: 600 }}>{user.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--info)' }}>{user.email}</td>
                    <td>{user.company.name}</td>
                    <td>
                      <span className="badge badge-purple">{user.address.city}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          Showing {filtered.length} of {data.length} users
          {sortDir && <span> · Sorted by name {sortDir === 'asc' ? 'A→Z' : 'Z→A'}</span>}
          {cityFilter !== 'All' && <span> · Filtered by {cityFilter}</span>}
        </div>
      </div>
    </div>
  )
}
