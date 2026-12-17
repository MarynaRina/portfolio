import { useEffect, useRef, useState } from 'react'
import { DemoBar } from '../components/DemoBar'
import { l, type Localized } from '../i18n'
import { useApp } from '../navigation'

type Service = { title: Localized; price: number }
type Day = { label: Localized; inSentence: Localized }
type Booking = { service: Service; barber: Localized; day: Day; time: string; isNew: boolean }
type Message = { author: 'bot' | 'client'; text: Localized }
type Step = 'service' | 'barber' | 'day' | 'time' | 'confirm' | 'done'
type Draft = { service?: Service; barber?: Localized; day?: Day; time?: string }
type Option = { label: Localized; select: () => void }

const haircut: Service = { title: l('Стрижка', 'Strzyżenie'), price: 70 }
const beard: Service = { title: l('Борода', 'Broda'), price: 50 }
const combo: Service = { title: l('Стрижка + борода', 'Strzyżenie + broda'), price: 110 }
const services = [haircut, beard, combo]

const oskar = l('Оскар', 'Oskar')
const max = l('Макс', 'Maks')
const barbers = [oskar, max]

const today: Day = { label: l('Сьогодні', 'Dzisiaj'), inSentence: l('сьогодні', 'dzisiaj') }
const tomorrow: Day = { label: l('Завтра', 'Jutro'), inSentence: l('завтра', 'jutro') }
const saturday: Day = { label: l('У суботу', 'W sobotę'), inSentence: l('у суботу', 'w sobotę') }
const days = [today, tomorrow, saturday]

const slots = ['10:00', '11:00', '12:30', '14:00', '15:30', '17:00']

const initialBookings: Booking[] = [
  { service: haircut, barber: oskar, day: today, time: '10:00', isNew: false },
  { service: combo, barber: max, day: today, time: '12:30', isNew: false },
  { service: beard, barber: oskar, day: tomorrow, time: '15:30', isNew: false },
]

const greeting: Message = {
  author: 'bot',
  text: l('Привіт! Це Oskar Barber. На що вас записати?', 'Cześć! Tu Oskar Barber. Na co Cię zapisać?'),
}

export function Barber() {
  const { t } = useApp()
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [step, setStep] = useState<Step>('service')
  const [draft, setDraft] = useState<Draft>({})
  const [typing, setTyping] = useState(false)
  const [bookings, setBookings] = useState(initialBookings)
  const timer = useRef<number | undefined>(undefined)
  const chat = useRef<HTMLDivElement>(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    chat.current?.scrollTo({ top: chat.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, step])

  const advance = (client: Localized, reply: Localized, next: Step, patch: Draft, onReply?: () => void) => {
    setMessages((current) => [...current, { author: 'client', text: client }])
    setDraft((current) => ({ ...current, ...patch }))
    setTyping(true)
    timer.current = window.setTimeout(() => {
      setMessages((current) => [...current, { author: 'bot', text: reply }])
      setStep(next)
      setTyping(false)
      onReply?.()
    }, 650)
  }

  const restart = () => {
    window.clearTimeout(timer.current)
    setMessages([greeting])
    setStep('service')
    setDraft({})
    setTyping(false)
  }

  const askDay = l('Коли вам зручно?', 'Kiedy Ci pasuje?')

  const options = (): Option[] => {
    if (typing) return []
    const { service, barber, day, time } = draft
    switch (step) {
      case 'service':
        return services.map((option) => ({
          label: l(`${option.title.uk} · ${option.price} zł`, `${option.title.pl} · ${option.price} zł`),
          select: () => advance(option.title, l('Добре. До кого записати?', 'Super. Do kogo Cię zapisać?'), 'barber', { service: option }),
        }))
      case 'barber':
        return barbers.map((option) => ({
          label: option,
          select: () => advance(option, askDay, 'day', { barber: option }),
        }))
      case 'day':
        return days.map((option) => ({
          label: option.label,
          select: () => advance(option.label, l('Ось вільні години:', 'Oto wolne godziny:'), 'time', { day: option }),
        }))
      case 'time': {
        if (!service || !barber || !day) return []
        const taken = new Set(
          bookings.filter((item) => item.barber === barber && item.day === day).map((item) => item.time),
        )
        return [
          ...slots
            .filter((slot) => !taken.has(slot))
            .map((slot) => ({
              label: l(slot, slot),
              select: () =>
                advance(
                  l(slot, slot),
                  l(
                    `Перевірте:\n${service.title.uk}\nМайстер: ${barber.uk}\n${day.label.uk}, ${slot}\n${service.price} zł\n\nЗаписую?`,
                    `Sprawdź:\n${service.title.pl}\nBarber: ${barber.pl}\n${day.label.pl}, ${slot}\n${service.price} zł\n\nZapisać?`,
                  ),
                  'confirm',
                  { time: slot },
                ),
            })),
          {
            label: l('← Інший день', '← Inny dzień'),
            select: () => advance(l('Інший день', 'Inny dzień'), askDay, 'day', {}),
          },
        ]
      }
      case 'confirm': {
        if (!service || !barber || !day || !time) return []
        return [
          {
            label: l('Так, записуй', 'Tak, zapisz'),
            select: () =>
              advance(
                l('Так, записуй', 'Tak, zapisz'),
                l(
                  `Готово! Чекаємо вас ${day.inSentence.uk} о ${time}. Нагадаю за 2 години до візиту.`,
                  `Gotowe! Czekamy na Ciebie ${day.inSentence.pl} o ${time}. Przypomnę 2 godziny przed wizytą.`,
                ),
                'done',
                {},
                () => setBookings((current) => [{ service, barber, day, time, isNew: true }, ...current]),
              ),
          },
          { label: l('Почати спочатку', 'Zacznij od nowa'), select: restart },
        ]
      }
      case 'done':
        return [{ label: l('Ще один запис', 'Kolejna wizyta'), select: restart }]
    }
  }

  return (
    <>
      <DemoBar />
      <div className="barber">
        <div className="barber-intro">
          <h1>{t(l('Бот записує клієнта за 20 секунд', 'Bot zapisuje klienta w 20 sekund'))}</h1>
          <p>
            {t(
              l(
                'Натискайте кнопки в телефоні й дивіться, як запис з’являється у власника.',
                'Klikaj przyciski w telefonie i zobacz, jak rezerwacja pojawia się u właściciela.',
              ),
            )}
          </p>
        </div>
        <div className="barber-stage">
          <div className="phone">
            <div className="phone-header">
              <span className="phone-avatar">OB</span>
              <div className="phone-title">
                <span className="phone-name">Oskar Barber</span>
                <span className="phone-status">{t(typing ? l('друкує…', 'pisze…') : l('бот', 'bot'))}</span>
              </div>
            </div>
            <div className="phone-chat" ref={chat}>
              {messages.map((message, index) => (
                <div key={index} className={`bubble ${message.author}`}>
                  {t(message.text)}
                </div>
              ))}
              {typing && (
                <div className="bubble bot typing">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>
            <div className="phone-options">
              {options().map((option) => (
                <button key={option.label.uk} onClick={option.select}>
                  {t(option.label)}
                </button>
              ))}
            </div>
          </div>
          <div className="owner">
            <h2>{t(l('Так це бачить власник', 'Tak to widzi właściciel'))}</h2>
            {bookings.map((booking) => (
              <div
                key={`${booking.barber.uk}-${booking.day.label.uk}-${booking.time}`}
                className={booking.isNew ? 'owner-row new' : 'owner-row'}
              >
                <div className="owner-when">
                  <span className="owner-time">{booking.time}</span>
                  <span className="owner-day">{t(booking.day.label)}</span>
                </div>
                <div className="owner-what">
                  <span className="owner-service">{t(booking.service.title)}</span>
                  <span className="owner-barber">{t(booking.barber)}</span>
                </div>
                <span className="owner-price">{booking.service.price} zł</span>
                {booking.isNew && <span className="owner-badge">{t(l('нове', 'nowe'))}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
