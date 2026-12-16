import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import { TIERS } from '../tiers'

export default function MemberDashboard() {
  const { user } = useAuth()
  const tier = user ? TIERS.find(t => t.id === user.tier) : TIERS[0]

  return (
    <main className="page">
      <section className="dashboard">
        <h2>Your Dashboard</h2>
        <p className="muted">Welcome! You are a member of BlackBird-2030.</p>
        <p>Your tier: {tier.name}</p>
        <p>Features:</p>
        <ul>
          {tier.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        <Link to="/profile" className="button">View Profile</Link>
        <Link to="/content" className="button">Access Content</Link>
        <Link to="/billing" className="button">Manage Billing</Link>
        <Link to="/logout" className="button">Logout</Link>
      </section>
    </main>
  )
}