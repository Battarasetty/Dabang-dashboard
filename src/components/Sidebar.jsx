import { LayoutDashboard, Trophy, ShoppingCart, Package, BarChart2, MessageSquare, Settings, LogOut, Tag, ChevronLeft, Users } from 'lucide-react'
import './Sidebar.css'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'orders', label: 'Order', icon: ShoppingCart },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'salesreport', label: 'Sales Report', icon: BarChart2 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ activePage, setActivePage, sidebarOpen, setSidebarOpen }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Tag size={18} />
        </div>
        <span className="logo-text">Dabang</span>
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <ChevronLeft size={16} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${activePage === id ? 'active' : ''}`}
            onClick={() => setActivePage(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-promo">
          <div className="promo-icon">
            <Tag size={20} />
          </div>
          <p className="promo-name">Dabang Pro</p>
          <p className="promo-desc">Get access to all features on letumbus</p>
          <button className="promo-btn">Get Pro</button>
        </div>

        <button className="nav-item signout">
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
