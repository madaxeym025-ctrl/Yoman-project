import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import api, { API_BASE_URL } from '../../api/axios.js'

function imageUrl(path) {
  if (!path) return ''
  const cleaned = path.replace(/\\/g, '/').replace(/^.*pictures\//, 'pictures/')
  return `${API_BASE_URL}/${cleaned}`
}

export default function PutDashboard() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', price: '' })
  const [currentImage, setCurrentImage] = useState('')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setForm({ name: res.data.name, price: res.data.price })
        setCurrentImage(res.data.image)
      })
      .catch(() => setStatus({ type: 'error', text: 'Could not load this product.' }))
      .finally(() => setLoading(false))
  }, [id])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleImageChange(e) {
    const file = e.target.files[0]
    setImage(file || null)
    setPreview(file ? URL.createObjectURL(file) : '')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', text: '' })

    const data = new FormData()
    data.append('name', form.name)
    data.append('price', form.price)
    if (image) data.append('image', image)

    try {
      await api.put(`/products/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      navigate('/dashboard/products')
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Could not update the product.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p>Loading…</p>

  return (
    <div className="form-page">
      <div className="dashboard-header">
        <h1>Edit product</h1>
        <p>Update the details, or leave the image as is.</p>
      </div>

      <form className="dashboard-form" onSubmit={handleSubmit}>
        {status.text && <p className={`status-msg ${status.type}`}>{status.text}</p>}

        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="price">Price</label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="image">Replace image (optional)</label>
          <input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} />
          <img className="form-preview" src={preview || imageUrl(currentImage)} alt="Current" />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving…' : 'Save changes'}
          </button>
          <Link to="/dashboard/products" className="btn btn-outline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
