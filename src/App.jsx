import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Leaderboard from './pages/Leaderboard'
import Orders from './pages/Orders'
import Products from './pages/Products'
import SalesReport from './pages/SalesReport'
import Messages from './pages/Messages'
import Settings from './pages/Settings'
import UsersTable from './pages/UsersTable'
import './index.css'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const pages = {
    dashboard: <Dashboard />,
    leaderboard: <Leaderboard />,
    orders: <Orders />,
    products: <Products />,
    salesreport: <SalesReport />,
    messages: <Messages />,
    settings: <Settings />,
    users: <UsersTable />,
  }

  return (
    <div className={`app-layout ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="main-content">
        <Header activePage={activePage} setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
        <main className="page-content">
          {pages[activePage] || <Dashboard />}
        </main>
      </div>
    </div>
  )
}
