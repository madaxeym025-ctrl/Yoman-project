import { useEffect, useState } from 'react'
import api from '../../api/axios.js'

export default function DashboardContact() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  function loadContacts() {
    setLoading(true)
    api
      .get('/contacts')
      .then((res) => setContacts(res.data))
      .catch(() => setError('Could not load contact messages.'))
      .finally(() => setLoading(false))
  }

  useEffect(loadContacts, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this message?')) return
    setDeletingId(id)
    try {
      await api.delete(`/contacts/${id}`)
      setContacts((prev) => prev.filter((c) => c._id !== id))
    } catch {
      alert('Could not delete this message.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <div className="dashboard-header">
        <h1>Contact messages</h1>
        <p>Messages submitted through the site's contact form.</p>
      </div>

      {loading && <p>Loading…</p>}
      {error && <p className="status-msg error">{error}</p>}

      {!loading && !error && contacts.length === 0 && <p>No messages yet.</p>}

      {!loading && contacts.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c) => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td className="table-message">{c.message}</td>
                  <td className="table-actions">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(c._id)}
                      disabled={deletingId === c._id}
                    >
                      {deletingId === c._id ? 'Deleting…' : 'Delete'}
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
