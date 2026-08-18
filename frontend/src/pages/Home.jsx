import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/products')
      .then((res) => setFeatured(res.data.slice(0, 3)))
      .catch(() => setError('Could not load products. Is the backend running on port 5000?'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Handpicked goods</p>
          <h1>Good things, chosen with care.</h1>
          <p className="hero-lede">
            Yoman brings together a small, considered collection of everyday products —
            simple to browse, easy to trust.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-gold">Shop the collection</Link>
            <Link to="/contact" className="btn btn-outline">Get in touch</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <h2>Featured products</h2>
          <Link to="/shop" className="section-link">View all →</Link>
        </div>

        {loading && <p>Loading products…</p>}
        {error && <p className="status-msg error">{error}</p>}
        {!loading && !error && featured.length === 0 && (
          <p>No products yet — check back soon.</p>
        )}

        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      <section className="container section perks">
        <div className="perk">
          <h3>Simple browsing</h3>
          <p>A shop page that gets out of your way so you can see what's on offer.</p>
        </div>
        <div className="perk">
          <h3>Direct contact</h3>
          <p>Questions go straight to us — no ticket numbers, no runaround.</p>
        </div>
        <div className="perk">
          <h3>Kept up to date</h3>
          <p>Our team manages the catalogue from a dedicated dashboard, daily.</p>
        </div>
      </section>
    </>
  )
}
