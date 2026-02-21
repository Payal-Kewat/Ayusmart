import { useState } from 'react'
import './Affiliate.css'

export default function Affiliate() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="affiliate-page section">
        <div className="container affiliate-success">
          <h1>You're in!</h1>
          <p>We've received your interest. We'll send your unique affiliate code and instructions to your email shortly.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="affiliate-page section">
      <div className="container">
        <div className="affiliate-header">
          <h1>Join Our Affiliate Program</h1>
          <p>Earn cashback and rewards by sharing Ayusmart with your network. Every customer gets a unique code.</p>
        </div>

        <div className="affiliate-benefits">
          <div className="benefit-card">
            <span className="benefit-icon">💰</span>
            <h3>50% wallet deduction</h3>
            <p>Maximum allowed on all your purchases</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">🔄</span>
            <h3>100% cashback</h3>
            <p>On the amount you actually pay (excluding wallet) on all purchases ever</p>
          </div>
          <div className="benefit-card">
            <span className="benefit-icon">🎁</span>
            <h3>Referral rewards</h3>
            <p>Earn direct, transferable cash for every sale you refer</p>
          </div>
        </div>

        <div className="affiliate-cta-block">
          <div className="affiliate-cta-content">
            <h2>Get your affiliate code</h2>
            <p>Let's discuss how you can start your affiliate journey with us.</p>
            <form className="affiliate-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <button type="submit" className="btn btn-primary">Get started</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
