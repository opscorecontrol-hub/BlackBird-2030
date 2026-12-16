import React from 'react'
import { Link } from 'react-router-dom'
import { TIERS } from '../tiers'

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <p className="kicker">BlackBird-2030</p>
        <h1>Professional community platform, rebuilt locally.</h1>
        <p className="lede">
          A niche community for SaaS professionals. Choose a tier that fits your needs —
          from solo practitioner to scaling team.
        </p>
        <div className="hero-actions">
          <Link to="/pricing" className="button">View tiers</Link>
          <Link to="/signup" className="button outline">Sign up</Link>
        </div>
      </section>
      <section className="tiers-preview">
        <h2>What you get at every tier</h2>
        <div className="tiers-grid">
          {TIERS.map(tier => (
            <article key={tier.id} className={`tier ${tier.id === 'Scale' ? 'featured' : ''}`}>
              <h3>{tier.name}</h3>
              <div className="price">${tier.price}<span>/mo</span></div>
              <p className="blurb">{tier.blurb}</p>
              <ul className="features">
                {tier.features.slice(0, 4).map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="note">Membership includes community access, resources, and events.</p>
      </section>
    </main>
  )
}