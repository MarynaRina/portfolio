import { asset } from '../assets'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { useReveal } from '../components/useReveal'
import { copy } from '../content/copy'
import { audiences, contacts, faq, prices, process, work, type WorkItem } from '../content/portfolio'
import { scrollToAnchor, useApp } from '../navigation'

function Visual({ item }: { item: WorkItem }) {
  const { t } = useApp()
  const alt = `${item.name} ${t(copy.previewAlt)}`
  if (item.device === 'browser') {
    return (
      <div className="frame-browser">
        <div className="frame-bar">
          <i />
          <i />
          <i />
          <span>{item.name}</span>
        </div>
        <img src={asset(item.image)} alt={alt} loading="lazy" />
      </div>
    )
  }
  return (
    <div className="frame-phone">
      <img src={asset(item.image)} alt={alt} loading="lazy" />
    </div>
  )
}

export function Home() {
  const { go, t } = useApp()
  useReveal()
  const telegram = contacts.telegram.replace(/^@/, '')
  const whatsapp = contacts.whatsapp.replace(/\D/g, '')

  return (
    <div className="home">
      <header className="nav">
        <div className="nav-inner">
          <button
            className="nav-logo"
            aria-label="Maryna"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            m
          </button>
          <nav>
            <button onClick={() => scrollToAnchor('work')}>{t(copy.navWork)}</button>
            <button onClick={() => scrollToAnchor('pricing')}>{t(copy.navPricing)}</button>
            <button onClick={() => scrollToAnchor('process')}>{t(copy.navProcess)}</button>
          </nav>
          <LanguageSwitch />
          <button className="nav-cta" onClick={() => scrollToAnchor('contact')}>
            {t(copy.navCta)}
          </button>
        </div>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <span className="status">
            <i />
            {t(copy.status)}
          </span>
          <h1>
            {t(copy.heroBefore)}
            <em>{t(copy.heroEmphasis)}</em>
          </h1>
          <p className="hero-lead">{t(copy.heroLead)}</p>
          <div className="hero-actions">
            <button className="button button-accent" onClick={() => scrollToAnchor('work')}>
              {t(copy.heroPrimary)}
            </button>
            <button className="button button-outline" onClick={() => scrollToAnchor('contact')}>
              {t(copy.heroSecondary)}
            </button>
          </div>
          <ul className="hero-points">
            {copy.heroPoints.map((point) => (
              <li key={point.en}>{t(point)}</li>
            ))}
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
            <b>✓</b> {t(copy.chip)}
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...audiences, ...audiences].map((name, index) => (
            <span key={index}>
              {t(name)}
              <b>✦</b>
            </span>
          ))}
        </div>
      </div>

      <section className="section container" id="work">
        <div className="section-head" data-reveal>
          <span className="kicker">{t(copy.workKicker)}</span>
          <h2>
            {t(copy.workBefore)}
            <em>{t(copy.workEmphasis)}</em>
          </h2>
          <p>{t(copy.workLead)}</p>
        </div>
        <div className="work-list">
          {work.map((item, index) => (
            <article key={item.page} className="work-card" data-reveal>
              <div className="work-visual" data-tone={item.page}>
                <Visual item={item} />
              </div>
              <div className="work-copy">
                <span className="work-index">
                  0{index + 1} — {t(item.kind)}
                </span>
                <h3>{item.name}</h3>
                <p>{t(item.description)}</p>
                <ul className="tags">
                  {item.tags.map((tag) => (
                    <li key={tag.en}>{t(tag)}</li>
                  ))}
                </ul>
                <button className="button button-dark" data-page={item.page} onClick={() => go(item.page)}>
                  {t(copy.openDemo)} <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing" id="pricing">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">{t(copy.pricingKicker)}</span>
            <h2>
              {t(copy.pricingBefore)}
              <em>{t(copy.pricingEmphasis)}</em>
            </h2>
            <p>{t(copy.pricingLead)}</p>
          </div>
          <div className="price-grid">
            {prices.map((price) => (
              <div key={price.title.en} className={price.note ? 'price-card featured' : 'price-card'} data-reveal>
                {price.note && <span className="price-note">{t(price.note)}</span>}
                <h3>{t(price.title)}</h3>
                <p>{t(price.description)}</p>
                <div className="price-value">
                  <small>{t(copy.from)}</small> {price.from} <small>{t(copy.currency)}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="process">
        <div className="section-head" data-reveal>
          <span className="kicker">{t(copy.processKicker)}</span>
          <h2>
            {t(copy.processBefore)}
            <em>{t(copy.processEmphasis)}</em>
          </h2>
        </div>
        <ol className="process">
          {process.map((step, index) => (
            <li key={step.title.en} data-reveal>
              <span className="process-number">0{index + 1}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.description)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section container faq-section">
        <div className="section-head" data-reveal>
          <span className="kicker">{t(copy.faqKicker)}</span>
          <h2>
            {t(copy.faqBefore)}
            <em>{t(copy.faqEmphasis)}</em>
          </h2>
        </div>
        <div className="faq" data-reveal>
          {faq.map((item) => (
            <details key={item.question.en}>
              <summary>{t(item.question)}</summary>
              <p>{t(item.answer)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact container" id="contact" data-reveal>
        <h2>
          {t(copy.contactBefore)}
          <em>{t(copy.contactEmphasis)}</em>
        </h2>
        <p>{t(copy.contactText)}</p>
        <div className="contact-actions">
          {telegram && (
            <a className="button button-light" href={`https://t.me/${telegram}`} target="_blank" rel="noreferrer">
              {t(copy.telegramButton)}
            </a>
          )}
          {whatsapp && (
            <a className="button button-light" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
              {t(copy.whatsappButton)}
            </a>
          )}
          {!telegram && !whatsapp && <span className="contact-soon">{t(copy.contactSoon)}</span>}
        </div>
      </section>

      <footer className="home-footer container">
        <span>© 2026 {t(copy.footerName)}</span>
        <span>{t(copy.footerNote)}</span>
      </footer>
    </div>
  )
}
