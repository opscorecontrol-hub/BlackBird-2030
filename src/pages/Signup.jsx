import React from 'react'
import { useAuth } from '../auth'

export default function Signup() {
  const { user, signup } = useAuth()
  const params = new URLSearchParams(window.location.search)
  const tierParam = params.get('tier') || 'Starter'
  const defaultTier = ['Starter', 'Growth', 'Scale'].includes(tierParam) ? tierParam : 'Starter'

  const handleSubmit = (e) => {
    e.preventDefault()
    const email = e.target.elements.email.value.trim()
    if (!email) return
    signup(email, defaultTier)
  }

  return (
    <main className="page">
      <h2>Join the community</h2>
      <p className="muted">Create your account and choose a membership tier.</p>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Email</label>
          <input type="email" name="email" placeholder="you@example.com" required />
        </div>
        <div className="field">
          <label>Tier</label>
          <select name="tier" defaultValue={defaultTier}>
            <option value="Starter">Starter ($47/mo)</option>
            <option value="Growth">Growth ($97/mo)</option>
            <option value="Scale">Scale ($197/mo)</option>
          </select>
        </div>
        <button type="submit" className="button">Create account</button>
        <p className="note">Sign up stores your email and chosen tier in your browser's localStorage.</p>
      </form>
    </main>
  )
}