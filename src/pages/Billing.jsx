import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import { TIERS } from '../tiers'

export default function Billing() {
  const { user } = useAuth()
  const tier = user ? TIERS.find(t => t.id === user.tier) : null
  return (
    <main className="page">
      <section className="billing">
        <h2>Billing</h2>
        <p className="muted">Manage your payment method.</p>
        {tier ? (
          <>
            <p>Current plan: {tier.name}</p>
            <p>Billing: ${tier.price}/mo (auto-renewing)</p>
            <p>Payment method: (not configured yet)</p>
          </>
        ) : (
          <p>You are not signed in.</p>
        )}
        <Link to="/member" className="button">Back to Dashboard</Link>
      </section>
    </main>
  )
}