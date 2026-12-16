import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import { TIERS } from '../tiers'

export default function Profile() {
  const { user } = useAuth()
  const tierName = user ? (TIERS.find(t => t.id === user.tier)?.name || user.tier) : 'Not set'
  return (
    <main className="page">
      <section className="profile">
        <h2>Your Profile</h2>
        <p className="muted">Manage your account details.</p>
        <p>Tier: {tierName}</p>
        <p>Email: {user ? user.email : 'not set'}</p>
        <Link to="/member" className="button">Back to Dashboard</Link>
      </section>
    </main>
  )
}