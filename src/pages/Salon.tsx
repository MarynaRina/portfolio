import { useState } from 'react'
import { asset } from '../assets'
import { DemoBar } from '../components/DemoBar'

type Service = { title: string; description: string; minutes: number; price: number }

const services: Service[] = [
  { title: 'Hybrid manicure', description: 'Shaping, cuticle care and long-lasting colour', minutes: 90, price: 140 },
  { title: 'Pedicure', description: 'Classic care with a relaxing foot massage', minutes: 75, price: 160 },
  { title: 'Brow shaping', description: 'Precise shape that suits your face', minutes: 30, price: 60 },
  { title: 'Brow lamination', description: 'Fuller, groomed brows for up to six weeks', minutes: 60, price: 150 },
  { title: 'Facial cleansing', description: 'Deep cleansing with a calming mask', minutes: 75, price: 220 },
  { title: 'Lash lift', description: 'Natural curl and lift, no extensions needed', minutes: 60, price: 170 },
]

const times = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30']

const gallery = ['salon-nails', 'salon-manicure', 'salon-art']

type Form = { service: Service | null; date: string; time: string; name: string; phone: string }

type Field = keyof Form

const emptyForm: Form = { service: null, date: '', time: '', name: '', phone: '' }

const errorMessages: Record<Field, string> = {
  service: 'Choose a service',
  date: 'Pick a date, today or later',
  time: 'Pick a time',
  name: 'Enter your name',
  phone: 'Enter a phone number, at least 9 digits',
}

function currentDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

function validate(form: Form, today: string): Set<Field> {
  const errors = new Set<Field>()
  if (!form.service) errors.add('service')
  if (!form.date || form.date < today) errors.add('date')
  if (!form.time) errors.add('time')
  if (!form.name.trim()) errors.add('name')
  if (form.phone.replace(/\D/g, '').length < 9) errors.add('phone')
  return errors
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Salon() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<Set<Field>>(new Set())
  const [submitted, setSubmitted] = useState(false)
  const today = currentDate()

  const edit = <K extends Field>(field: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => new Set([...current].filter((item) => item !== field)))
  }

  const submit = () => {
    const found = validate(form, today)
    setErrors(found)
    setSubmitted(found.size === 0)
  }

  const reset = () => {
    setForm(emptyForm)
    setErrors(new Set())
    setSubmitted(false)
  }

  const label = (field: Field, title: string) => (
    <div className="salon-label">
      <span>{title}</span>
      {errors.has(field) && <span className="salon-error">{errorMessages[field]}</span>}
    </div>
  )

  return (
    <>
      <DemoBar />
      <div className="salon" lang="en">
        <header className="salon-nav">
          <span className="salon-logo">lumi</span>
          <nav>
            <button onClick={() => scrollToId('salon-services')}>Services</button>
            <button onClick={() => scrollToId('salon-gallery')}>Gallery</button>
            <button onClick={() => scrollToId('booking')}>Book</button>
          </nav>
          <button className="salon-pill" onClick={() => scrollToId('booking')}>
            Book now
          </button>
        </header>

        <section className="salon-hero">
          <div className="salon-hero-copy">
            <span className="salon-eyebrow">Beauty studio · Wrocław</span>
            <h1>
              Time that is <em>just for you.</em>
            </h1>
            <p>
              Manicure, brows and facial care in the heart of Wrocław. Pick a time online and we will take care of
              the rest.
            </p>
            <div className="salon-actions">
              <button className="salon-button" onClick={() => scrollToId('booking')}>
                Book a visit
              </button>
              <button className="salon-link" onClick={() => scrollToId('salon-services')}>
                See services →
              </button>
            </div>
            <dl className="salon-facts">
              <div>
                <dt>Open daily</dt>
                <dd>10:00 – 19:00</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Old Town, Wrocław</dd>
              </div>
            </dl>
          </div>
          <div className="salon-hero-visual">
            <img src={asset('photos/salon-hero.jpg')} alt="Facial treatment at Lumi Studio" />
            <div className="salon-float">
              <span>Next free slot</span>
              <b>Today, 14:30</b>
            </div>
          </div>
        </section>

        <section className="salon-section" id="salon-services">
          <h2>
            Our <em>services</em>
          </h2>
          <div className="salon-services">
            {services.map((service) => (
              <button
                key={service.title}
                className="salon-service"
                onClick={() => {
                  edit('service', service)
                  setSubmitted(false)
                  scrollToId('booking')
                }}
              >
                <span className="salon-service-top">
                  <span className="salon-service-title">{service.title}</span>
                  <span className="salon-service-price">{service.price} zł</span>
                </span>
                <span className="salon-service-text">{service.description}</span>
                <span className="salon-service-meta">{service.minutes} min · Book →</span>
              </button>
            ))}
          </div>
        </section>

        <section className="salon-gallery" id="salon-gallery">
          {gallery.map((name) => (
            <img key={name} src={asset(`photos/${name}.jpg`)} alt="Nail art at Lumi Studio" loading="lazy" />
          ))}
        </section>

        <section className="salon-section" id="booking">
          <h2>
            Book your <em>visit</em>
          </h2>
          <div className="salon-booking">
            <img className="salon-booking-photo" src={asset('photos/salon-booking.jpg')} alt="" loading="lazy" />
            {submitted && form.service ? (
              <div className="salon-card salon-success">
                <span className="salon-success-icon">✓</span>
                <h3>Thank you, {form.name}!</h3>
                <p className="salon-summary">
                  {form.service.title}
                  <br />
                  {formatDate(form.date)} at {form.time}
                </p>
                <p className="salon-note">
                  This is a demo, so nothing was sent. On a real website the request would reach the owner on
                  Telegram or by email.
                </p>
                <button className="salon-button" onClick={reset}>
                  Book another visit
                </button>
              </div>
            ) : (
              <div className="salon-card">
                {label('service', 'Service')}
                <div className="salon-chips">
                  {services.map((service) => (
                    <button
                      key={service.title}
                      className={service === form.service ? 'salon-chip active' : 'salon-chip'}
                      onClick={() => edit('service', service)}
                    >
                      {service.title}
                    </button>
                  ))}
                </div>

                {label('date', 'Date')}
                <input
                  className="salon-input"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(event) => edit('date', event.target.value)}
                />

                {label('time', 'Time')}
                <div className="salon-chips">
                  {times.map((time) => (
                    <button
                      key={time}
                      className={time === form.time ? 'salon-chip active' : 'salon-chip'}
                      onClick={() => edit('time', time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <div className="salon-pair">
                  <div>
                    {label('name', 'Name')}
                    <input
                      className="salon-input"
                      type="text"
                      placeholder="Anna"
                      value={form.name}
                      onChange={(event) => edit('name', event.target.value)}
                    />
                  </div>
                  <div>
                    {label('phone', 'Phone')}
                    <input
                      className="salon-input"
                      type="tel"
                      placeholder="+48 000 000 000"
                      value={form.phone}
                      onChange={(event) => edit('phone', event.target.value)}
                    />
                  </div>
                </div>

                <button className="salon-button salon-submit" onClick={submit}>
                  Confirm booking
                </button>
              </div>
            )}
          </div>
        </section>

        <footer className="salon-footer">
          <span className="salon-logo">lumi</span>
          <span>Open daily 10:00 – 19:00 · Old Town, Wrocław</span>
        </footer>
      </div>
    </>
  )
}
