import { useState } from 'react'
import { DemoBar } from '../components/DemoBar'
import { l, type Localized } from '../i18n'
import { useApp } from '../navigation'

type Service = { title: Localized; minutes: number; price: number }

const services: Service[] = [
  { title: l('Манікюр гібридний', 'Manicure hybrydowy'), minutes: 90, price: 140 },
  { title: l('Педикюр', 'Pedicure'), minutes: 75, price: 160 },
  { title: l('Корекція брів', 'Regulacja brwi'), minutes: 30, price: 60 },
  { title: l('Ламінування брів', 'Laminacja brwi'), minutes: 60, price: 150 },
  { title: l('Чистка обличчя', 'Oczyszczanie twarzy'), minutes: 75, price: 220 },
  { title: l('Ламінування вій', 'Lifting rzęs'), minutes: 60, price: 170 },
]

const times = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30']

type Form = { service: Service | null; date: string; time: string; name: string; phone: string }

type Field = keyof Form

const emptyForm: Form = { service: null, date: '', time: '', name: '', phone: '' }

const errorMessages: Record<Field, Localized> = {
  service: l('Оберіть послугу', 'Wybierz usługę'),
  date: l('Оберіть дату, не раніше сьогодні', 'Wybierz datę, nie wcześniej niż dzisiaj'),
  time: l('Оберіть час', 'Wybierz godzinę'),
  name: l('Напишіть ім’я', 'Wpisz imię'),
  phone: l('Вкажіть номер, мінімум 9 цифр', 'Podaj numer, minimum 9 cyfr'),
}

function currentDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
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

function scrollToBooking() {
  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
}

export function Salon() {
  const { t } = useApp()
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

  const fieldTitle = (field: Field, title: Localized) => (
    <div className="salon-field">
      <span>{t(title)}</span>
      {errors.has(field) && <span className="salon-error">{t(errorMessages[field])}</span>}
    </div>
  )

  return (
    <>
      <DemoBar />
      <div className="salon">
        <section className="salon-hero">
          <div className="salon-hero-copy">
            <span className="salon-logo">lumi studio</span>
            <h1>{t(l('Час тільки для вас', 'Czas tylko dla Ciebie'))}</h1>
            <p>
              {t(
                l(
                  'Манікюр, брови та догляд за обличчям у центрі Вроцлава. Запис онлайн за хвилину.',
                  'Manicure, brwi i pielęgnacja twarzy w centrum Wrocławia. Rezerwacja online w minutę.',
                ),
              )}
            </p>
            <button className="salon-button" onClick={scrollToBooking}>
              {t(l('Записатись', 'Umów wizytę'))}
            </button>
          </div>
          <div className="salon-arch">
            <span className="salon-sun" />
            <span className="salon-spark">✦</span>
            <span className="salon-spark second">✦</span>
          </div>
        </section>

        <section className="salon-section">
          <h2>{t(l('Послуги', 'Usługi'))}</h2>
          <div className="salon-services">
            {services.map((service) => (
              <button
                key={service.title.uk}
                className="salon-service"
                onClick={() => {
                  edit('service', service)
                  setSubmitted(false)
                  scrollToBooking()
                }}
              >
                <span className="salon-service-title">{t(service.title)}</span>
                <span className="salon-service-meta">
                  {service.minutes} {t(l('хв', 'min'))}
                </span>
                <span className="salon-service-price">{service.price} zł</span>
              </button>
            ))}
          </div>
        </section>

        <section className="salon-section" id="booking">
          <h2>{t(l('Онлайн-запис', 'Rezerwacja online'))}</h2>
          {submitted && form.service ? (
            <div className="salon-card salon-success">
              <span className="salon-success-icon">✓</span>
              <h3>{t(l(`Дякуємо, ${form.name}!`, `Dziękujemy, ${form.name}!`))}</h3>
              <p>
                {t(form.service.title)} · {form.date} · {form.time}
              </p>
              <p className="salon-note">
                {t(
                  l(
                    'Це демо, заявка нікуди не відправилась. На справжньому сайті вона прийшла б власнику в телеграм або на пошту.',
                    'To demo, zgłoszenie nigdzie nie zostało wysłane. Na prawdziwej stronie trafiłoby do właściciela na Telegram lub e-mail.',
                  ),
                )}
              </p>
              <button className="salon-button" onClick={reset}>
                {t(l('Ще один запис', 'Kolejna rezerwacja'))}
              </button>
            </div>
          ) : (
            <div className="salon-card">
              {fieldTitle('service', l('Послуга', 'Usługa'))}
              <div className="salon-chips">
                {services.map((service) => (
                  <button
                    key={service.title.uk}
                    className={service === form.service ? 'salon-chip active' : 'salon-chip'}
                    onClick={() => edit('service', service)}
                  >
                    {t(service.title)}
                  </button>
                ))}
              </div>

              {fieldTitle('date', l('Дата', 'Data'))}
              <input
                className="salon-input"
                type="date"
                min={today}
                value={form.date}
                onChange={(event) => edit('date', event.target.value)}
              />

              {fieldTitle('time', l('Час', 'Godzina'))}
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

              {fieldTitle('name', l('Ім’я', 'Imię'))}
              <input
                className="salon-input"
                type="text"
                placeholder={t(l('Оля', 'Ola'))}
                value={form.name}
                onChange={(event) => edit('name', event.target.value)}
              />

              {fieldTitle('phone', l('Телефон', 'Telefon'))}
              <input
                className="salon-input"
                type="tel"
                placeholder="+48 000 000 000"
                value={form.phone}
                onChange={(event) => edit('phone', event.target.value)}
              />

              <button className="salon-button salon-submit" onClick={submit}>
                {t(l('Записатись', 'Umów wizytę'))}
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
