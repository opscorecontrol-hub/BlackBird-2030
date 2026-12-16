import React from 'react'
import { Link } from 'react-router-dom'

const RESOURCES = [
  { title: 'Community Handbook', type: 'guide', desc: 'Getting started with BlackBird-2030 community norms and tools.' },
  { title: 'SaaS Growth Playbook', type: 'article', desc: 'A practical playbook for growing your SaaS from first customers to recurring revenue.' },
  { title: 'Monthly Webinar Recordings', type: 'video', desc: 'Recordings of live member events and Q&A sessions.' },
  { title: 'Tier-Specific Guides', type: 'guide', desc: 'Deep dives tailored to your current membership tier.' },
  { title: 'Job Board', type: 'resource', desc: 'Curated SaaS job opportunities shared by the community.' },
]

export default function ContentArea() {
  return (
    <main className="page">
      <section className="content">
        <h2>Community Content</h2>
        <p className="muted">Access exclusive articles, webinars, and resources.</p>
        <div className="resources">
          {RESOURCES.map((r, i) => (
            <article key={i} className="resource">
              <span className="badge">{r.type}</span>
              <h4>{r.title}</h4>
              <p>{r.desc}</p>
            </article>
          ))}
        </div>
        <Link to="/member" className="button">Back to Dashboard</Link>
      </section>
    </main>
  )
}