import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { DropOffNotice } from '../components/DropOffNotice'
import { PHARMACY_INFO, dropOffSubject } from '../data/pharmacyData'
import './ContactPage.css'

// Keep the original subject values for incoming links and the contact endpoint.
const GENERAL_SUBJECT = 'General question'
const DELIVERY_SUBJECT = 'OTC Delivery Order'
const TOPICS = [
  {
    value: GENERAL_SUBJECT,
    label: 'General question',
    prompt: 'What would you like to ask the pharmacy?',
  },
  {
    value: DELIVERY_SUBJECT,
    label: 'Over-the-counter delivery',
    prompt: 'List the items and quantities you need.',
  },
  {
    value: 'Prescription Refill Question',
    label: 'Refill question',
    prompt: 'Ask a general question about refills.',
  },
  {
    value: 'Kosher Vitamins / Meds Inquiry',
    label: 'Kosher vitamins and remedies',
    prompt: 'Which product would you like to ask about?',
  },
  {
    value: dropOffSubject,
    label: 'UPS, FedEx or PUDO drop-off',
    prompt: 'Which carrier are you using?',
  },
]
const OTHER = 'custom'
const topicFor = (value: string) => (TOPICS.some((topic) => topic.value === value) ? value : OTHER)

function formatPhoneNumber(input: string): string {
  // Mobile autofill can include a US country code.
  const raw = input.replace(/\D/g, '')
  const digits = (raw.length === 11 && raw.startsWith('1') ? raw.slice(1) : raw).slice(0, 10)
  if (digits.length === 0) return ''
  if (digits.length <= 3) return '(' + digits
  if (digits.length <= 6) return '(' + digits.slice(0, 3) + ') ' + digits.slice(3)
  return '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + ' - ' + digits.slice(6)
}

function StoreHours() {
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'America/New_York',
  }).format(new Date())
  return (
    <section className="pc-hours" aria-labelledby="pc-hours-heading">
      <h2 id="pc-hours-heading">
        <Clock size={21} aria-hidden="true" />
        Pharmacy hours
      </h2>
      <dl>
        {PHARMACY_INFO.hours.map(({ day, time }) => (
          <div key={day} className={today === day ? 'pc-today' : undefined}>
            <dt>
              {day}
              {today === day && <span>Today</span>}
            </dt>
            <dd>{time}</dd>
          </div>
        ))}
      </dl>
      <p>Brooklyn time. Please call ahead for holiday hours.</p>
    </section>
  )
}

type SendState = 'idle' | 'sending' | 'sent' | 'unavailable' | 'unconfirmed'

export function ContactPage({ endpoint }: { endpoint?: string }) {
  const preview = !endpoint
  const { executeRecaptcha } = useGoogleReCaptcha()
  const [searchParams] = useSearchParams()
  const initialSubject = searchParams.get('subject')?.trim() || GENERAL_SUBJECT

  const [topic, setTopic] = useState(() => topicFor(initialSubject))
  const [customSubject, setCustomSubject] = useState(() =>
    topicFor(initialSubject) === OTHER ? initialSubject : '',
  )
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [message, setMessage] = useState('')
  const [state, setState] = useState<SendState>('idle')
  const statusRef = useRef<HTMLDivElement>(null)
  const topicRef = useRef<HTMLSelectElement>(null)

  const subject = topic === OTHER ? customSubject : topic
  const delivery = topic === DELIVERY_SUBJECT
  const loading = state === 'sending'
  const failed = state === 'unavailable' || state === 'unconfirmed'

  useEffect(() => {
    setTopic(topicFor(initialSubject))
    setCustomSubject(topicFor(initialSubject) === OTHER ? initialSubject : '')
    setState((previous) => (previous === 'sending' ? previous : 'idle'))
  }, [initialSubject])

  useEffect(() => {
    if (state === 'sent' || failed) statusRef.current?.focus()
  }, [state, failed])

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(formatPhoneNumber(e.target.value))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (loading) return
    const text = e.currentTarget.querySelector<HTMLTextAreaElement>('#contact-message')
    if (text && !message.trim()) {
      text.setCustomValidity('Please enter a message.')
      text.reportValidity()
      return
    }
    if (!endpoint) {
      // Validate the layout without sending any data to Google or the pharmacy.
      setState('sent')
      return
    }
    if (!executeRecaptcha) {
      setState('unavailable')
      return
    }
    setState('sending')
    let token: string
    try {
      token = await executeRecaptcha('contact_form')
      if (!token) {
        setState('unavailable')
        return
      }
    } catch {
      setState('unavailable')
      return
    }

    const payload = {
      from_name: name.trim(),
      email: email.trim(),
      phone_number: phoneNumber,
      subject: subject.trim(),
      message: message.trim(),
      recaptchaToken: token,
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok || !result?.success) {
        setState('unconfirmed')
        return
      }
      setName('')
      setPhoneNumber('')
      setEmail('')
      setMessage('')
      setCustomSubject('')
      setState('sent')
    } catch {
      setState('unconfirmed')
    }
  }

  function newMessage() {
    if (!preview) {
      setTopic(topicFor(initialSubject))
      setCustomSubject(topicFor(initialSubject) === OTHER ? initialSubject : '')
    }
    setState('idle')
    requestAnimationFrame(() => topicRef.current?.focus())
  }

  return (
    <div className="wrap pc-page">
      <section className="pc-intro" aria-labelledby="pc-title">
        <p className="eyebrow">Contact us</p>
        <h1 id="pc-title">How can we help?</h1>
        <p className="pc-lede">
          For refills or questions about your prescription, call us directly or stop by the
          pharmacy.
        </p>
        <div className="pc-links">
          <a href={PHARMACY_INFO.phoneHref}>
            <span className="pc-icon">
              <Phone aria-hidden="true" size={22} />
            </span>
            <span>
              <strong>Call the pharmacy</strong>
              <span>{PHARMACY_INFO.phoneDisplay}</span>
            </span>
          </a>
          <a href={PHARMACY_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
            <span className="pc-icon">
              <MapPin aria-hidden="true" size={23} />
            </span>
            <span>
              <strong>Get directions</strong>
              <span>{PHARMACY_INFO.address}</span>
            </span>
          </a>
        </div>
      </section>

      <section className="pc-card" aria-labelledby="pc-form-heading">
        {state === 'sent' ? (
          <div className="pc-sent" ref={statusRef} tabIndex={-1}>
            <CheckCircle2 size={42} aria-hidden="true" />
            <h2 id="pc-form-heading">
              {preview ? 'Preview complete' : delivery ? 'Request sent' : 'Message sent'}
            </h2>
            <p>
              {preview
                ? 'The form passed validation. Nothing was sent to Parkaid.'
                : delivery
                  ? 'Thank you. Please wait for the pharmacy to confirm your delivery.'
                  : 'Thank you for reaching out to Parkaid Pharmacy.'}
            </p>
            <button type="button" className="btn btn-outline" onClick={newMessage}>
              {preview ? 'Back to the form' : 'Send another message'}
            </button>
          </div>
        ) : (
          <>
            <h2 id="pc-form-heading">{delivery ? 'Request a delivery' : 'Send a message'}</h2>
            {preview && (
              <p className="pc-preview">
                Preview only. Use sample details. Nothing will be sent to the pharmacy.
              </p>
            )}
            <form onSubmit={handleSubmit} aria-labelledby="pc-form-heading" aria-busy={loading}>
              <fieldset disabled={loading}>
                <legend>All fields are required.</legend>
                <div className="pc-row">
                  <label htmlFor="contact-topic">Topic</label>
                  <div className="pc-select">
                    <select
                      ref={topicRef}
                      id="contact-topic"
                      name={topic === OTHER ? 'topic' : 'subject'}
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      required
                    >
                      {TOPICS.map(({ value, label }) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                      <option value={OTHER}>Something else</option>
                    </select>
                    <ChevronDown size={18} aria-hidden="true" />
                  </div>
                </div>
                {topic === dropOffSubject && (
                  <div role="status">
                    <DropOffNotice />
                  </div>
                )}
                {topic === OTHER && (
                  <div className="pc-row">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      required
                      pattern=".*\S.*"
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                    />
                  </div>
                )}
                <div className="pc-pair">
                  <div className="pc-row">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      name="from_name"
                      required
                      autoComplete="name"
                      pattern=".*\S.*"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="pc-row">
                    <label htmlFor="contact-phone">Phone number</label>
                    <input
                      id="contact-phone"
                      name="phone_number"
                      type="tel"
                      required
                      autoComplete="tel-national"
                      inputMode="tel"
                      placeholder="(718) 555 - 0123"
                      title="Enter a 10-digit phone number"
                      pattern="\([0-9]{3}\) [0-9]{3} - [0-9]{4}"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                    />
                  </div>
                </div>
                <div className="pc-row">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="pc-row">
                  <label htmlFor="contact-message">
                    {delivery ? 'What would you like delivered?' : 'Message'}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    aria-describedby="pc-privacy"
                    value={message}
                    onChange={(e) => {
                      e.target.setCustomValidity('')
                      setMessage(e.target.value)
                    }}
                    placeholder={
                      TOPICS.find((option) => option.value === topic)?.prompt ||
                      'How can we help you?'
                    }
                  />
                </div>
                <p id="pc-privacy">
                  <ShieldCheck size={19} aria-hidden="true" />
                  <span>
                    For your privacy, leave out prescription numbers, medical details and insurance
                    information.
                  </span>
                </p>
              </fieldset>

              {failed && (
                <div className="pc-failure" role="alert" tabIndex={-1} ref={statusRef}>
                  <AlertCircle size={20} aria-hidden="true" />
                  <p>
                    {state === 'unavailable'
                      ? 'We couldn’t verify the form. Your message hasn’t been sent. Try again or call '
                      : 'We couldn’t confirm your message went through. Please call '}
                    <a href={PHARMACY_INFO.phoneHref}>{PHARMACY_INFO.phoneDisplay}</a>.
                  </p>
                </div>
              )}
              <button className="btn btn-solid pc-submit" type="submit" disabled={loading}>
                {loading && <Loader2 aria-hidden="true" size={19} />}
                {preview
                  ? 'Check form'
                  : loading
                    ? 'Sending…'
                    : delivery
                      ? 'Send delivery request'
                      : 'Send message'}
              </button>
            </form>
          </>
        )}
        {!preview && <div id="contact-captcha" />}
      </section>

      <StoreHours />
    </div>
  )
}
