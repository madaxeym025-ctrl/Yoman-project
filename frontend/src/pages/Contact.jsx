import { useState } from 'react'
import api from '../api/axios.js'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', text: '' })
    try {
      await api.post('/contacts', form)
      setStatus({ type: 'success', text: 'Message sent — we will get back to you soon.' })
      setForm(initialForm)
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Something went wrong sending your message.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="container section contact-section">
      <div className="contact-intro">
        <h1>Contact us</h1>
        <p>
          Have a question about an order, a product, or anything else? Send it over and
          our team will reply directly.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        {status.text && <p className={`status-msg ${status.type}`}>{status.text}</p>}

        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </section>
  )
}
