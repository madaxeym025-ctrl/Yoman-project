import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Overview', end: true },
  { to: '/dashboard/products', label: 'Products' },
  { to: '/dashboard/products/new', label: 'Add product' },
  { to: '/dashboard/contacts', label: 'Contact messages' }
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">Yoman</div>
      <span className="sidebar-label">Dashboard</span>

      <nav className="sidebar-nav">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/" className="sidebar-back">
        ← Back to site
      </NavLink>
    </aside>
  )
}
