import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { API_BASE_URL } from '../../api/axios.js'

function imageUrl(path) {
  if (!path) return ''
  const cleaned = path.replace(/\\/g, '/').replace(/^.*pictures\//, 'pictures/')
  return `${API_BASE_URL}/${cleaned}`
}

export default function GetDashboard() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  function loadProducts() {
    setLoading(true)
    api
      .get('/products')
      .then((res) => setProducts(res.data))
      .catch(() => setError('Could not load products.'))
      .finally(() => setLoading(false))
  }

  useEffect(loadProducts, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this product?')) return
    setDeletingId(id)
    try {
      await api.delete(`/products/${id}`)
      setProducts((prev) => prev.filter((p) => p._id !== id))
    } catch {
      alert('Could not delete this product.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <div className="dashboard-header dashboard-header-row">
        <div>
          <h1>Products</h1>
          <p>Everything currently listed in the shop.</p>
        </div>
        <Link to="/dashboard/products/new" className="btn btn-primary">
          + Add product
        </Link>
      </div>

      {loading && <p>Loading…</p>}
      {error && <p className="status-msg error">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products yet.</p>}

      {!loading && products.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>
                    {p.image ? (
                      <img className="table-thumb" src={imageUrl(p.image)} alt={p.name} />
                    ) : (
                      <div className="table-thumb table-thumb-empty" />
                    )}
                  </td>
                  <td>{p.name}</td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td className="table-actions">
                    <Link to={`/dashboard/products/edit/${p._id}`} className="btn btn-outline btn-sm">
                      Edit
                    </Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(p._id)}
                      disabled={deletingId === p._id}
                    >
                      {deletingId === p._id ? 'Deleting…' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
