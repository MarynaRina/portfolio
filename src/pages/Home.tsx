import { LanguageSwitch } from '../components/DemoBar'
import { contacts, demos, prices, steps } from '../content/portfolio'
import { l } from '../i18n'
import { scrollToAnchor, useApp, type Page } from '../navigation'

function Preview({ page }: { page: Page }) {
  const { t } = useApp()
  if (page === 'salon')
    return (
      <span className="demo-preview preview-salon">
        <span className="preview-arch" />
        <span className="preview-salon-name">lumi</span>
      </span>
    )
  if (page === 'barber')
    return (
      <span className="demo-preview preview-barber">
        <span className="preview-bubble">{t(l('На що вас записати?', 'Na co Cię zapisać?'))}</span>
        <span className="preview-bubble mine">{t(l('Стрижка', 'Strzyżenie'))}</span>
        <span className="preview-bubble">{t(l('Готово, о 14:00 ✓', 'Gotowe, o 14:00 ✓'))}</span>
      </span>
    )
  return (
    <span className="demo-preview preview-cafe">
      <span className="preview-cup">☕</span>
      <span className="preview-cafe-name">ziarno.</span>
    </span>
  )
}

export function Home() {
  const { go, t } = useApp()
  const telegram = contacts.telegram.replace(/^@/, '')
  const whatsapp = contacts.whatsapp.replace(/\D/g, '')

  return (
    <div className="home">
      <header className="home-header">
        <span className="home-logo">
          {t(l('марина', 'maryna'))}
          <span className="home-logo-dot">.</span>
        </span>
        <nav className="home-nav">
          <button onClick={() => scrollToAnchor('demos')}>{t(l('Роботи', 'Projekty'))}</button>
          <button onClick={() => scrollToAnchor('prices')}>{t(l('Ціни', 'Ceny'))}</button>
          <button onClick={() => scrollToAnchor('contact')}>{t(l('Контакт', 'Kontakt'))}</button>
        </nav>
        <LanguageSwitch />
      </header>

      <section className="hero">
        <p className="eyebrow">{t(l('Розробка для малого бізнесу', 'Programowanie dla małych firm'))}</p>
        <h1>
          {t(l('Сайти та боти, які ', 'Strony i boty, które '))}
          <span className="highlight">{t(l('записують клієнтів за вас', 'zapisują klientów za Ciebie'))}</span>
        </h1>
        <p className="hero-text">
          {t(
            l(
              'Я Марина. Роблю сайти, телеграм-ботів і застосунки для салонів, барбершопів, кав’ярень та інших невеликих справ. Говорите напряму зі мною, без менеджерів.',
              'Jestem Maryna. Tworzę strony, boty i aplikacje dla salonów, barberów, kawiarni i innych małych firm. Rozmawiasz bezpośrednio ze mną, bez pośredników.',
            ),
          )}
        </p>
        <div className="hero-actions">
          <button className="button button-primary" onClick={() => scrollToAnchor('demos')}>
            {t(l('Подивитись демо', 'Zobacz demo'))}
          </button>
          <button className="button button-ghost" onClick={() => scrollToAnchor('contact')}>
            {t(l('Написати мені', 'Napisz do mnie'))}
          </button>
        </div>
      </section>

      <section className="block" id="demos">
        <h2>{t(l('Спробуйте самі', 'Wypróbuj'))}</h2>
        <p className="block-lead">
          {t(
            l(
              'Три демо-проєкти для вигаданих бізнесів. Усе клікається.',
              'Trzy projekty demonstracyjne dla fikcyjnych firm. Wszystko można kliknąć.',
            ),
          )}
        </p>
        <div className="demo-grid">
          {demos.map((demo) => (
            <button key={demo.page} className="demo-card" data-page={demo.page} onClick={() => go(demo.page)}>
              <Preview page={demo.page} />
              <span className="demo-info">
                <span className="demo-name">{demo.name}</span>
                <span className="demo-title">{t(demo.title)}</span>
                <span className="demo-description">{t(demo.description)}</span>
                <span className="demo-open">{t(l('Відкрити демо →', 'Otwórz demo →'))}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="block" id="prices">
        <h2>{t(l('Послуги та ціни', 'Usługi i ceny'))}</h2>
        <p className="block-lead">
          {t(
            l(
              'Точну ціну називаю до початку роботи, після короткої розмови.',
              'Dokładną cenę podaję przed rozpoczęciem pracy, po krótkiej rozmowie.',
            ),
          )}
        </p>
        <div className="price-grid">
          {prices.map((price) => (
            <div key={price.title.uk} className="price-card">
              <h3>{t(price.title)}</h3>
              <p>{t(price.description)}</p>
              <div className="price-value">
                <span>{t(l('від', 'od'))}</span> {price.from} zł
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2>{t(l('Як ми працюємо', 'Jak pracujemy'))}</h2>
        <div className="steps">
          {steps.map((step, index) => (
            <div key={step.title.uk} className="step">
              <span className="step-number">0{index + 1}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.description)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>{t(l('Розкажіть, чим займаєтесь', 'Opowiedz, czym się zajmujesz'))}</h2>
        <p>
          {t(
            l(
              'Напишіть пару речень. Безкоштовно скажу, що вам реально треба і скільки це коштуватиме.',
              'Napisz kilka zdań. Bezpłatnie powiem, czego naprawdę potrzebujesz i ile to będzie kosztować.',
            ),
          )}
        </p>
        <div className="contact-actions">
          {telegram && (
            <a className="button button-light" href={`https://t.me/${telegram}`} target="_blank" rel="noreferrer">
              Telegram
            </a>
          )}
          {whatsapp && (
            <a className="button button-light" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          )}
          {!telegram && !whatsapp && (
            <span className="contact-soon">{t(l('Контакти скоро будуть тут', 'Kontakt pojawi się tu wkrótce'))}</span>
          )}
        </div>
      </section>

      <footer className="home-footer">© 2026 {t(l('Марина', 'Maryna'))}</footer>
    </div>
  )
}
