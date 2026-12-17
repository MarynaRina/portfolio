import { asset } from '../assets'
import { useReveal } from '../components/useReveal'
import { audiences, contacts, faq, prices, process, work, type WorkItem } from '../content/portfolio'
import { scrollToAnchor, useGo } from '../navigation'

function Visual({ item }: { item: WorkItem }) {
  if (item.device === 'browser') {
    return (
      <div className="frame-browser">
        <div className="frame-bar">
          <i />
          <i />
          <i />
          <span>{item.name}</span>
        </div>
        <img src={asset(item.image)} alt={`${item.name} preview`} loading="lazy" />
      </div>
    )
  }
  return (
    <div className="frame-phone">
      <img src={asset(item.image)} alt={`${item.name} preview`} loading="lazy" />
    </div>
  )
}

export function Home() {
  const go = useGo()
  useReveal()
  const telegram = contacts.telegram.replace(/^@/, '')
  const whatsapp = contacts.whatsapp.replace(/\D/g, '')

  return (
    <div className="home">
      <header className="nav">
        <div className="nav-inner">
          <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            maryna<span>.</span>
          </button>
          <nav>
            <button onClick={() => scrollToAnchor('work')}>Work</button>
            <button onClick={() => scrollToAnchor('pricing')}>Pricing</button>
            <button onClick={() => scrollToAnchor('process')}>Process</button>
          </nav>
          <button className="nav-cta" onClick={() => scrollToAnchor('contact')}>
            Start a project
          </button>
        </div>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <span className="status">
            <i />
            Taking on new projects
          </span>
          <h1>
            Websites that turn visitors into <em>booked clients.</em>
          </h1>
          <p className="hero-lead">
            I’m Maryna. I design and build websites, booking bots and mobile apps for salons, barbershops, cafés and
            other small businesses.
          </p>
          <div className="hero-actions">
            <button className="button button-accent" onClick={() => scrollToAnchor('work')}>
              See the work
            </button>
            <button className="button button-outline" onClick={() => scrollToAnchor('contact')}>
              Start a project
            </button>
          </div>
          <ul className="hero-points">
            <li>Price agreed before we start</li>
            <li>You see progress as I work</li>
            <li>You talk directly to me</li>
          </ul>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="mock-browser">
            <div className="frame-bar">
              <i />
              <i />
              <i />
              <span>Lumi Studio</span>
            </div>
            <img src={asset('previews/salon.jpg')} alt="" />
          </div>
          <div className="mock-phone">
            <img src={asset('previews/barber.jpg')} alt="" />
          </div>
          <div className="mock-chip">
            <b>✓</b> Booked · Today 14:30
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...audiences, ...audiences].map((name, index) => (
            <span key={index}>
              {name}
              <b>✦</b>
            </span>
          ))}
        </div>
      </div>

      <section className="section container" id="work">
        <div className="section-head" data-reveal>
          <span className="kicker">Selected work</span>
          <h2>
            Three demos you can <em>actually use.</em>
          </h2>
          <p>Fictional businesses, real working features. Click, book, order and see how it feels.</p>
        </div>
        <div className="work-list">
          {work.map((item, index) => (
            <article key={item.page} className="work-card" data-reveal>
              <div className="work-visual" data-tone={item.page}>
                <Visual item={item} />
              </div>
              <div className="work-copy">
                <span className="work-index">
                  0{index + 1} — {item.kind}
                </span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <ul className="tags">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <button className="button button-dark" data-page={item.page} onClick={() => go(item.page)}>
                  Open live demo <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing" id="pricing">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">Pricing</span>
            <h2>
              Clear prices, <em>no surprises.</em>
            </h2>
            <p>Starting prices in Polish złoty. You get the exact price before any work begins.</p>
          </div>
          <div className="price-grid">
            {prices.map((price) => (
              <div key={price.title} className={price.note ? 'price-card featured' : 'price-card'} data-reveal>
                {price.note && <span className="price-note">{price.note}</span>}
                <h3>{price.title}</h3>
                <p>{price.description}</p>
                <div className="price-value">
                  <small>from</small> {price.from} <small>PLN</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="process">
        <div className="section-head" data-reveal>
          <span className="kicker">Process</span>
          <h2>
            Simple from the <em>first message.</em>
          </h2>
        </div>
        <ol className="process">
          {process.map((step, index) => (
            <li key={step.title} data-reveal>
              <span className="process-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section container faq-section">
        <div className="section-head" data-reveal>
          <span className="kicker">Questions</span>
          <h2>
            Good to <em>know.</em>
          </h2>
        </div>
        <div className="faq" data-reveal>
          {faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact container" id="contact" data-reveal>
        <h2>
          Have a project <em>in mind?</em>
        </h2>
        <p>
          Tell me a few words about your business. I’ll tell you for free what you actually need and what it will
          cost.
        </p>
        <div className="contact-actions">
          {telegram && (
            <a className="button button-light" href={`https://t.me/${telegram}`} target="_blank" rel="noreferrer">
              Message on Telegram
            </a>
          )}
          {whatsapp && (
            <a className="button button-light" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
              Message on WhatsApp
            </a>
          )}
          {!telegram && !whatsapp && <span className="contact-soon">Contact links are coming soon</span>}
        </div>
      </section>

      <footer className="home-footer container">
        <span>© 2026 Maryna</span>
        <span>Demo businesses are fictional. Photos from Unsplash.</span>
      </footer>
    </div>
  )
}
