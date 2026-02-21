import { useState } from 'react'
import './Consultation.css'

export default function Consultation() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    concern: '',
    preferred: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  if (submitted) {
    return (
      <div className="consultation-page section">
        <div className="container consultation-success">
          <h1>Thank you!</h1>
          <p>We've received your consultation request. Our Ayurvedic practitioners will reach out within 24–48 hours.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="consultation-page section">
      <div className="container">
        <div className="consultation-header">
          <h1>Free Ayurvedic Consultation</h1>
          <p>Get personalized health advice from experienced Ayurvedic practitioners. Share your concerns and we'll suggest the right products and lifestyle tips.</p>
        </div>

        <div className="consultation-layout">
          <form className="consultation-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full name *</label>
              <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="concern">What would you like to discuss? *</label>
              <textarea id="concern" name="concern" rows={4} required value={form.concern} onChange={handleChange} placeholder="e.g. stress, digestion, skin, sleep..." />
            </div>
            <div className="form-group">
              <label htmlFor="preferred">Preferred contact</label>
              <select id="preferred" name="preferred" value={form.preferred} onChange={handleChange}>
                <option value="">Select</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary">Book consultation</button>
          </form>
          <div className="consultation-sidebar">
            <div className="sidebar-card">
              <h3>What to expect</h3>
              <ul>
                <li>15–20 min call or video consultation</li>
                <li>Personalized product recommendations</li>
                <li>Simple lifestyle and diet tips</li>
                <li>No charge, no commitment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
