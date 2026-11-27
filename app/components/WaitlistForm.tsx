'use client'

import { useEffect, useRef, useState } from 'react'

// What the business sells. Used to pick a balanced founding group across types.
export const BUSINESS_TYPES = [
  { value: 'shop', label: 'A shop (fashion, beauty, gadgets)' },
  { value: 'food', label: 'Food or drinks' },
  { value: 'digital', label: 'Digital products or courses' },
  { value: 'provisions', label: 'Provisions or wholesale' },
  { value: 'services', label: 'Services or bookings' },
  { value: 'stays', label: 'A hotel, guest house or shortlet' },
  { value: 'other', label: 'Something else' },
]

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok'; text: string } | { kind: 'err'; text: string }

// Posts to /api/waitlist. The API's spam checks need two things from this form:
// the hidden "company" field (only bots fill it) and how long the page was open.
export default function WaitlistForm({ id, buttonLabel = 'Join the beta' }: { id: string; buttonLabel?: string }) {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [businessType, setBusinessType] = useState('')
  const [state, setState] = useState<State>({ kind: 'idle' })
  const openedAt = useRef<number>(0)

  useEffect(() => {
    openedAt.current = Date.now()
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState({ kind: 'sending' })
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, businessType, company, elapsedMs: Date.now() - openedAt.current }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setState({ kind: 'err', text: data.error ?? 'We could not add you just now. Please try again, or message us on WhatsApp.' })
        return
      }
      setState({
        kind: 'ok',
        text: data.message === 'You are already on the waitlist!'
          ? 'You are already on the list. We will be in touch before the beta opens.'
          : 'You are on the list. We will contact you before the beta opens in March 2027.',
      })
      setEmail('')
      setBusinessType('')
    } catch {
      setState({ kind: 'err', text: 'We could not reach our server. Check your connection and try again.' })
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false} aria-describedby={`${id}-msg`}>
      <div className="form__field">
        <label htmlFor={`${id}-email`} className="skip">Email address</label>
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="form__field form__field--select">
        <label htmlFor={`${id}-type`} className="skip">What do you sell?</label>
        <select id={`${id}-type`} value={businessType} onChange={(e) => setBusinessType(e.target.value)} className={businessType ? '' : 'is-empty'}>
          <option value="">What do you sell?</option>
          {BUSINESS_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      <div className="form__hp" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>
      <button className="btn btn--primary" type="submit" disabled={state.kind === 'sending'}>
        {state.kind === 'sending' ? 'Adding you…' : buttonLabel}
      </button>
      <p id={`${id}-msg`} className={`form__msg ${state.kind === 'ok' ? 'form__msg--ok' : state.kind === 'err' ? 'form__msg--err' : ''}`} role="status" aria-live="polite">
        {state.kind === 'ok' || state.kind === 'err' ? state.text : ''}
      </p>
    </form>
  )
}
