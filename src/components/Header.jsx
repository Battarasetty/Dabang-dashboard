import { useState } from 'react'
import { Search, Bell, ChevronDown, Menu, Sun, Moon } from 'lucide-react'
import './Header.css'

const pageTitles = {
  dashboard: 'Dashboard',
  leaderboard: 'Leaderboard',
  orders: 'Orders',
  products: 'Products',
  salesreport: 'Sales Report',
  messages: 'Messages',
  settings: 'Settings',
}

export default function Header({ activePage, setSidebarOpen, sidebarOpen }) {
  const [search, setSearch] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  return (
    <header className="header">
      <div className="header-left">
        {!sidebarOpen && (
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
        )}
        <h1 className="page-title">{pageTitles[activePage] || 'Dashboard'}</h1>
      </div>

      <div className="header-center">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Search here..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="icon-btn notif-btn">
          <Bell size={18} />
          <span className="notif-dot" />
        </button>

        <div className="lang-select">
          <span className="flag">🇺🇸</span>
          <span>Eng (US)</span>
          <ChevronDown size={14} />
        </div>

        <div className="user-menu">
          <div className="avatar-initials">MQ</div>
          <div className="user-info">
            <span className="user-name">Musfiq</span>
            <span className="user-role">Admin</span>
          </div>
          <ChevronDown size={14} />
        </div>
      </div>
    </header>
  )
}
