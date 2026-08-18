import { API_BASE_URL } from '../api/axios.js'

// The backend stores the image as a local file path (e.g. "pictures/123-name.jpg").
// It's served as a static file from the backend, so we point straight at it here.
function imageUrl(path) {
  if (!path) return ''
  const cleaned = path.replace(/\\/g, '/').replace(/^.*pictures\//, 'pictures/')
  return `${API_BASE_URL}/${cleaned}`
}

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        {product.image ? (
          <img src={imageUrl(product.image)} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-card-placeholder">No image</div>
        )}
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <span className="product-card-price">${Number(product.price).toFixed(2)}</span>
      </div>
    </article>
  )
}
