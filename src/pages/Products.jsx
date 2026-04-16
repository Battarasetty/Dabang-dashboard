import { useState } from 'react'
import { Plus, Search, Star, Pencil, Trash2 } from 'lucide-react'

const products = [
  { id: 1, name: 'Home Decor Range', category: 'Home & Living', price: '$245.00', stock: 142, rating: 4.5, sales: 320, img: '🏠' },
  { id: 2, name: 'Disney Princess Pink Bag III', category: 'Kids & Toys', price: '$89.50', stock: 67, rating: 4.8, sales: 215, img: '👜' },
  { id: 3, name: 'Bathroom Essentials Kit', category: 'Bath & Body', price: '$156.00', stock: 88, rating: 4.2, sales: 180, img: '🧴' },
  { id: 4, name: 'Apple Smartwatch Series 9', category: 'Electronics', price: '$399.99', stock: 45, rating: 4.9, sales: 412, img: '⌚' },
  { id: 5, name: 'Organic Skincare Bundle', category: 'Beauty', price: '$75.20', stock: 203, rating: 4.6, sales: 290, img: '🌿' },
  { id: 6, name: 'Bluetooth Speaker Pro', category: 'Electronics', price: '$129.99', stock: 76, rating: 4.3, sales: 155, img: '🔊' },
  { id: 7, name: 'Sports Gear Bundle', category: 'Sports', price: '$189.00', stock: 34, rating: 4.4, sales: 98, img: '🏋️' },
  { id: 8, name: 'Kitchen Accessories Set', category: 'Kitchen', price: '$312.75', stock: 112, rating: 4.7, sales: 267, img: '🍳' },
]

export default function Products() {
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-title">Products ({filtered.length})</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
              <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 32, paddingRight: 12, paddingTop: 8, paddingBottom: 8, border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none' }} />
            </div>
            <button className="btn btn-primary btn-sm"><Plus size={14} /> Add Product</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {filtered.map(p => (
          <div key={p.id} className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: 40, textAlign: 'center', padding: '16px 0', background: 'var(--bg)', borderRadius: 8, marginBottom: 12 }}>{p.img}</div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{p.category}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--primary)' }}>{p.price}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Star size={13} fill="#fdcb6e" color="#fdcb6e" />
                <span style={{ fontSize: 12, fontWeight: 600 }}>{p.rating}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
              <span>Stock: <strong style={{ color: p.stock < 50 ? 'var(--danger)' : 'var(--success)' }}>{p.stock}</strong></span>
              <span>Sales: <strong style={{ color: 'var(--text)' }}>{p.sales}</strong></span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }}><Pencil size={12} /> Edit</button>
              <button className="btn btn-sm" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', border: 'none' }}><Trash2 size={12} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
