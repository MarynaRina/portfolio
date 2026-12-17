import { useEffect, useRef, useState } from 'react'
import { asset } from '../assets'
import { DemoBar } from '../components/DemoBar'

type Service = { title: string; price: number }
type Day = { label: string; spoken: string }
type Booking = { service: Service; barber: string; day: Day; time: string; isNew: boolean }
type Message = { author: 'bot' | 'client'; text: string }
type Step = 'service' | 'barber' | 'day' | 'time' | 'confirm' | 'done'
type Draft = { service?: Service; barber?: string; day?: Day; time?: string }
type Option = { label: string; select: () => void }

const haircut: Service = { title: 'Haircut', price: 70 }
const beard: Service = { title: 'Beard trim', price: 50 }
const combo: Service = { title: 'Haircut + beard', price: 110 }
const services = [haircut, beard, combo]

const barbers = ['Oskar', 'Max']

const today: Day = { label: 'Today', spoken: 'today' }
const tomorrow: Day = { label: 'Tomorrow', spoken: 'tomorrow' }
const saturday: Day = { label: 'Saturday', spoken: 'on Saturday' }
const days = [today, tomorrow, saturday]

const slots = ['10:00', '11:00', '12:30', '14:00', '15:30', '17:00']

const initialBookings: Booking[] = [
  { service: haircut, barber: 'Oskar', day: today, time: '10:00', isNew: false },
  { service: combo, barber: 'Max', day: today, time: '12:30', isNew: false },
  { service: beard, barber: 'Oskar', day: tomorrow, time: '15:30', isNew: false },
]

const features = [
  'Takes bookings 24/7, even when you are busy',
  'Shows only the time slots that are really free',
  'Sends you every new booking instantly',
  'Reminds clients before the visit',
]

const greeting: Message = { author: 'bot', text: 'Hi! This is Oskar Barber. What can I book for you?' }

export function Barber() {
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

  const advance = (client: string, reply: string, next: Step, patch: Draft, onReply?: () => void) => {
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

  const options = (): Option[] => {
    if (typing) return []
    const { service, barber, day, time } = draft
    switch (step) {
      case 'service':
        return services.map((option) => ({
          label: `${option.title} · ${option.price} zł`,
          select: () => advance(option.title, 'Great. Who would you like to see?', 'barber', { service: option }),
        }))
      case 'barber':
        return barbers.map((option) => ({
          label: option,
          select: () => advance(option, 'When works for you?', 'day', { barber: option }),
        }))
      case 'day':
        return days.map((option) => ({
          label: option.label,
          select: () => advance(option.label, 'Here are the free times:', 'time', { day: option }),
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
              label: slot,
              select: () =>
                advance(
                  slot,
                  `Please check:\n${service.title}\nBarber: ${barber}\n${day.label}, ${slot}\n${service.price} zł\n\nShall I book it?`,
                  'confirm',
                  { time: slot },
                ),
            })),
          { label: '← Another day', select: () => advance('Another day', 'When works for you?', 'day', {}) },
        ]
      }
      case 'confirm': {
        if (!service || !barber || !day || !time) return []
        return [
          {
            label: 'Yes, book it',
            select: () =>
              advance(
                'Yes, book it',
                `Done! See you ${day.spoken} at ${time}. I will remind you 2 hours before.`,
                'done',
                {},
                () => setBookings((current) => [{ service, barber, day, time, isNew: true }, ...current]),
              ),
          },
          { label: 'Start over', select: restart },
        ]
      }
      case 'done':
        return [{ label: 'Book another visit', select: restart }]
    }
  }

  const todaysBookings = bookings.filter((booking) => booking.day === today)
  const todaysRevenue = todaysBookings.reduce((sum, booking) => sum + booking.service.price, 0)

  return (
    <>
      <DemoBar />
      <div
        className="barber"
        lang="en"
        style={{
          backgroundImage: `linear-gradient(180deg, rgb(10 9 8 / 0.8), rgb(10 9 8 / 0.95)), url(${asset('photos/barbershop.jpg')})`,
        }}
      >
        <div className="barber-stage">
          <div className="barber-copy">
            <span className="barber-eyebrow">Booking bot demo</span>
            <h1>Your clients book while you cut.</h1>
            <p>Tap the buttons in the chat. The booking appears in the owner’s schedule right away.</p>
            <ul>
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="phone">
            <div className="phone-header">
              <img src={asset('photos/barber-avatar.jpg')} alt="" />
              <div className="phone-title">
                <span className="phone-name">Oskar Barber</span>
                <span className="phone-status">{typing ? 'typing…' : 'bot'}</span>
              </div>
            </div>
            <div className="phone-chat" ref={chat}>
              {messages.map((message, index) => (
                <div key={index} className={`bubble ${message.author}`}>
                  {message.text}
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
                <button key={option.label} onClick={option.select}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="owner">
            <h2>Owner’s schedule</h2>
            <div className="owner-stats">
              <div>
                <b>{todaysBookings.length}</b>
                <span>bookings today</span>
              </div>
              <div>
                <b>{todaysRevenue} zł</b>
                <span>expected today</span>
              </div>
            </div>
            {bookings.map((booking) => (
              <div
                key={`${booking.barber}-${booking.day.label}-${booking.time}`}
                className={booking.isNew ? 'owner-row new' : 'owner-row'}
              >
                <div className="owner-when">
                  <span className="owner-time">{booking.time}</span>
                  <span className="owner-day">{booking.day.label}</span>
                </div>
                <div className="owner-what">
                  <span className="owner-service">{booking.service.title}</span>
                  <span className="owner-barber">with {booking.barber}</span>
                </div>
                <span className="owner-price">{booking.service.price} zł</span>
                {booking.isNew && <span className="owner-badge">new</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
