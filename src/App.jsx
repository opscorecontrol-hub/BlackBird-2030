const tiers = [
  {
    name: 'Starter',
    price: 47,
    blurb: 'For a single operator getting started.',
    features: ['To be defined'],
  },
  {
    name: 'Growth',
    price: 97,
    blurb: 'For a growing team.',
    features: ['To be defined', 'Everything in Starter'],
  },
  {
    name: 'Scale',
    price: 197,
    blurb: 'For larger operations.',
    features: ['To be defined', 'Everything in Growth'],
  },
]

export default function App() {
  return (
    <main>
      <header>
        <p className="kicker">BlackBird-2030</p>
        <h1>BlackBird-2030</h1>
        <p className="lede">
          SaaS venture, rebuilt from scratch locally (December 2026).
          Product definition is pending &mdash; pricing tiers below are from
          the original project index.
        </p>
      </header>

      <section className="tiers" aria-label="Pricing tiers">
        {tiers.map((tier) => (
          <article className="tier" key={tier.name}>
            <h2>{tier.name}</h2>
            <p className="price">
              ${tier.price}
              <span>/mo</span>
            </p>
            <p className="blurb">{tier.blurb}</p>
            <ul>
              {tier.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button type="button" disabled>
              Coming soon
            </button>
          </article>
        ))}
      </section>

      <footer>
        <span>blackbird-2030 · scaffold v0.0.1 · no payments or accounts yet</span>
      </footer>
    </main>
  )
}
