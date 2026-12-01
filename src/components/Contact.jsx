import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { profile, socials } from '../data/portfolio.js'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', text: '' })
  const [errors, setErrors] = useState({})
  const sendingRef = useRef(false)

  const update = (e) => {
    const { name, value } = e.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    if (status.state === 'success' || status.state === 'error') {
      setStatus({ state: 'idle', text: '' })
    }
  }

  function validate() {
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!emailPattern.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.'
    if (form.subject.trim().length < 3) nextErrors.subject = 'Please enter a subject.'
    if (form.message.trim().length < 10) nextErrors.message = 'Please enter a message of at least 10 characters.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (sendingRef.current) return
    if (!validate()) {
      setStatus({ state: 'error', text: 'Please correct the highlighted fields.' })
      return
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus({ state: 'error', text: 'The contact form is not configured yet. Please email me directly.' })
      return
    }

    sendingRef.current = true
    setStatus({ state: 'sending', text: 'Sending...' })
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_email: profile.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      )
      setForm({ name: '', email: '', subject: '', message: '' })
      setErrors({})
      setStatus({ state: 'success', text: 'Message sent. Thank you, I will reply soon.' })
    } catch {
      setStatus({ state: 'error', text: `The message could not be sent. Please email ${profile.email} directly.` })
    } finally {
      sendingRef.current = false
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading title="Contact me" intro="Open to internships, junior developer roles and collaboration." />
        <div className="contact reveal">
          <ul className="contact__info">
            <li>
              <Icon name="mail" />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {socials.linkedin && (
              <li>
                <Icon name="linkedin" />
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a>
              </li>
            )}
            {socials.github && (
              <li>
                <Icon name="github" />
                <a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub profile</a>
              </li>
            )}
            <li>
              <Icon name="pin" />
              <span>{profile.location}</span>
            </li>
          </ul>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="form__row">
              <label>
                Name
                <input name="name" value={form.name} onChange={update} required autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
                {errors.name && <span id="name-error" className="form__error">{errors.name}</span>}
              </label>
              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
                {errors.email && <span id="email-error" className="form__error">{errors.email}</span>}
              </label>
            </div>
            <label>
              Subject
              <input name="subject" value={form.subject} onChange={update} required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined} />
              {errors.subject && <span id="subject-error" className="form__error">{errors.subject}</span>}
            </label>
            <label>
              Message
              <textarea name="message" rows="5" value={form.message} onChange={update} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
              {errors.message && <span id="message-error" className="form__error">{errors.message}</span>}
            </label>
            <button className="btn btn--primary" type="submit" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status.text && (
              <p className={`form__status form__status--${status.state}`} role={status.state === 'error' ? 'alert' : 'status'} aria-live="polite">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
