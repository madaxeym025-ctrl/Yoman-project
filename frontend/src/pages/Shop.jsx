import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    api
      .get('/products')
      .then((res) => setProducts(res.data))
      .catch(() => setError('Could not load products. Is the backend running on port 5000?'))
      .finally(() => setLoading(false))
  }, [])

  const visible = products.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <section className="container section">
      <div className="section-heading">
        <h1>Shop</h1>
        <input
          className="shop-search"
          type="search"
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {loading && <p>Loading products…</p>}
      {error && <p className="status-msg error">{error}</p>}
      {!loading && !error && visible.length === 0 && <p>No products found.</p>}

      <div className="product-grid">
        {visible.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </section>
  )
}
