import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios.js'

export default function Dashboard() {
  const [counts, setCounts] = useState({ products: null, contacts: null })
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/products'), api.get('/contacts')])
      .then(([productsRes, contactsRes]) => {
        setCounts({ products: productsRes.data.length, contacts: contactsRes.data.length })
      })
      .catch(() => setError('Could not reach the backend on port 5000.'))
  }, [])

  return (
    <div>
      <div className="dashboard-header">
        <h1>Overview</h1>
        <p>A quick look at what's in the store right now.</p>
      </div>

      {error && <p className="status-msg error">{error}</p>}

      <div className="stat-grid">
        <Link to="/dashboard/products" className="stat-card">
          <span className="stat-label">Products</span>
          <span className="stat-value">{counts.products ?? '—'}</span>
        </Link>
        <Link to="/dashboard/contacts" className="stat-card">
          <span className="stat-label">Contact messages</span>
          <span className="stat-value">{counts.contacts ?? '—'}</span>
        </Link>
        <Link to="/dashboard/products/new" className="stat-card stat-card-action">
          <span className="stat-label">Quick action</span>
          <span className="stat-value stat-value-sm">+ Add a product</span>
        </Link>
      </div>
    </div>
  )
}
