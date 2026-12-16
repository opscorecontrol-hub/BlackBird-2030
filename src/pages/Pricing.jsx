import React from 'react'
import { Link } from 'react-router-dom'

const TIERS = [
  {
    id: 'Starter',
    name: 'Starter',
    price: 47,
    blurb: 'For a single professional getting started.',
    features: ['Community forum access', 'Monthly newsletter', 'Read-only resource library'],
  },
  {
    id: 'Growth',
    name: 'Growth',
    price: 97,
    blurb: 'For a growing team.',
    features: ['Full resource library', 'Monthly live events', 'Private Discord channels'],
  },
  {
    id: 'Scale',
    name: 'Scale',
    price: 197,
    blurb: 'For larger teams needing dedicated support.',
    features: ['Unlimited seats', 'Priority support with 24h SLA', 'Quarterly strategy sessions'],
  },
]

export default function Pricing() {
  const navigate = () => import('react-router-dom').then(m => m.useNavigate).then(n => n())

  // We'll use a simpler approach: handle navigation via onClick calling the existing navigate from router-dom
  return (
    <main className="page">
      <h2>Membership tiers</h2>
      <p className="muted">Choose a tier that fits your professional needs.</p>
      <div className="tiers-grid">
        {TIERS.map((tier) => (
          <article key={tier.id} className={`tier ${tier.id === 'Scale' ? 'featured' : ''}`}>
            <h3>{tier.name}</h3>
            <div className="price">${tier.price}<span>/mo</span></div>
            <p className="blurb">{tier.blurb}</p>
            <ul className="features">
              {tier.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <button
              className={`cta ${tier.id === 'Scale' ? 'featured-cta' : ''}`}
              onClick={() => window.location.href = `/signup?tier=${tier.id}`}
            >
              Select {tier.name}
            </button>
          </article>
        ))}
      </div>
      <p className="note">Membership includes community access, resources, and events.</p>
    </main>
  )
}