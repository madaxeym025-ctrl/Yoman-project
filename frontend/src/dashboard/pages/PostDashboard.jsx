import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios.js'

export default function PostDashboard() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', price: '' })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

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
    if (!image) {
      setStatus({ type: 'error', text: 'Please choose a product image.' })
      return
    }
    setSubmitting(true)
    setStatus({ type: '', text: '' })

    const data = new FormData()
    data.append('name', form.name)
    data.append('price', form.price)
    data.append('image', image)

    try {
      await api.post('/products', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      navigate('/dashboard/products')
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Could not create the product.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-page">
      <div className="dashboard-header">
        <h1>Add product</h1>
        <p>Add a new item to the shop catalogue.</p>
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
          <label htmlFor="image">Image</label>
          <input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} />
          {preview && <img className="form-preview" src={preview} alt="Preview" />}
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : 'Create product'}
        </button>
      </form>
    </div>
  )
}
