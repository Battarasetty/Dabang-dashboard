import { useState } from 'react'
import { Search, Filter, Eye, Pencil, Trash2 } from 'lucide-react'

const ordersData = [
  { id: '#ORD001', customer: 'Sarah Johnson', product: 'Home Decor Range', date: 'Jan 15, 2024', amount: '$245.00', status: 'Delivered' },
  { id: '#ORD002', customer: 'Mike Peters', product: 'Apple Smartwatch Series 8', date: 'Jan 14, 2024', amount: '$399.99', status: 'Processing' },
  { id: '#ORD003', customer: 'Emma Wilson', product: 'Disney Princess Pink Bag', date: 'Jan 14, 2024', amount: '$89.50', status: 'Shipped' },
  { id: '#ORD004', customer: 'James Brown', product: 'Bathroom Essentials Kit', date: 'Jan 13, 2024', amount: '$156.00', status: 'Pending' },
  { id: '#ORD005', customer: 'Lisa Chen', product: 'Kitchen Accessories Set', date: 'Jan 13, 2024', amount: '$312.75', status: 'Delivered' },
  { id: '#ORD006', customer: 'Tom Harris', product: 'Sports Gear Bundle', date: 'Jan 12, 2024', amount: '$189.00', status: 'Cancelled' },
  { id: '#ORD007', customer: 'Anna Smith', product: 'Organic Skincare Kit', date: 'Jan 12, 2024', amount: '$75.20', status: 'Delivered' },
  { id: '#ORD008', customer: 'David Kim', product: 'Bluetooth Speaker Pro', date: 'Jan 11, 2024', amount: '$129.99', status: 'Processing' },
]

const statusColor = {
  Delivered: 'badge-success',
  Processing: 'badge-info',
  Shipped: 'badge-purple',
  Pending: 'badge-warning',
  Cancelled: 'badge-danger',
}

export default function Orders() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const statuses = ['All', 'Delivered', 'Processing', 'Shipped', 'Pending', 'Cancelled']

  const filtered = ordersData.filter(o =>
    (filter === 'All' || o.status === filter) &&
    (o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search))
  )

  return (
    <div>
      <div className="card">
        <div className="card-header" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div className="card-title">All Orders</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 32, paddingRight: 12, paddingTop: 8, paddingBottom: 8, border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', width: 200 }}
              />
            </div>
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', background: 'white' }}
            >
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{o.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar-initials" style={{ width: 28, height: 28, fontSize: 10 }}>
                        {o.customer.split(' ').map(n => n[0]).join('')}
                      </div>
                      {o.customer}
                    </div>
                  </td>
                  <td>{o.product}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{o.date}</td>
                  <td style={{ fontWeight: 600 }}>{o.amount}</td>
                  <td><span className={`badge ${statusColor[o.status]}`}>{o.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="icon-action" title="View"><Eye size={14} /></button>
                      <button className="icon-action" title="Edit"><Pencil size={14} /></button>
                      <button className="icon-action danger" title="Delete"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No orders found</div>
        )}
      </div>

      <style>{`
        .icon-action {
          width: 28px; height: 28px;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--text-muted);
          transition: all 0.15s;
        }
        .icon-action:hover { background: var(--primary-soft); color: var(--primary); border-color: var(--primary-light); }
        .icon-action.danger:hover { background: var(--danger-soft); color: var(--danger); border-color: var(--danger); }
      `}</style>
    </div>
  )
}
