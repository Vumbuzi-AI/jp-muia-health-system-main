import { useState, type FormEvent } from 'react'

import { CONTACT_EMAIL } from '../lib/contact'

const ENQUIRY_TOPICS = [
  { value: 'Investment', label: 'Investment' },
  { value: 'Partnership', label: 'Partnership, clinical or technology' },
  { value: 'Philanthropy', label: 'Philanthropy' },
  { value: 'Research', label: 'Research and clinical trials' },
  { value: 'Media', label: 'Media and speaking' },
  { value: 'Other', label: 'Something else' },
] as const

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number]['value']

const REGIONS = ['Africa', 'Europe', 'Middle East', 'North America', 'Elsewhere']

/**
 * TO GO LIVE: set VITE_ENQUIRY_ENDPOINT (Formspree, Basin, Netlify Forms or your
 * own server) and enquiries will POST there. Until then the form opens the
 * visitor's mail app with everything filled in, topic in the subject line.
 */
const ENDPOINT = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined) ?? ''

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

type Note = { text: string; ok: boolean } | null

type Props = {
  topic: EnquiryTopic
  onTopicChange: (topic: EnquiryTopic) => void
}

export default function EnquiryForm({ topic, onTopicChange }: Props) {
  const [note, setNote] = useState<Note>(null)
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>

    if (!data.name?.trim()) {
      setNote({ text: 'Please add your name so we can reply.', ok: false })
      form.querySelector<HTMLInputElement>('#f-name')?.focus()
      return
    }
    if (!EMAIL_RE.test(data.email ?? '')) {
      setNote({ text: 'Please add a valid email address so we can reply.', ok: false })
      form.querySelector<HTMLInputElement>('#f-email')?.focus()
      return
    }

    if (ENDPOINT) {
      setSending(true)
      try {
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        if (!res.ok) throw new Error(String(res.status))
        form.reset()
        setNote({ text: 'Thank you. We have your enquiry and will reply within two working days.', ok: true })
      } catch {
        setNote({ text: `That did not send. Please email ${CONTACT_EMAIL} instead.`, ok: false })
      } finally {
        setSending(false)
      }
      return
    }

    const body = `Name: ${data.name}\nOrganisation: ${data.organisation || '-'}\nEmail: ${data.email}\nRegion: ${data.region}\n\n${data.message || ''}`
    const subject = `${data.topic} enquiry - ${data.organisation || data.name}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setNote({ text: 'Your mail app should open with the message ready to send.', ok: true })
  }

  return (
    <form className="form" id="enquiry" noValidate onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-org">Organisation</label>
        <input id="f-org" name="organisation" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-region">Where you are</label>
        <select id="f-region" name="region" defaultValue="Africa">
          {REGIONS.map(r => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="f-topic">What you are writing about</label>
        <select id="f-topic" name="topic" value={topic} onChange={e => onTopicChange(e.target.value as EnquiryTopic)}>
          {ENQUIRY_TOPICS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="f-msg">Your message</label>
        <textarea id="f-msg" name="message" />
      </div>
      <div className="actions">
        <button className="btn btn-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send enquiry'}</button>
        <p className="alt">Or write directly to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      </div>
      <p className={`form-note${note && !note.ok ? ' is-error' : ''}`} role="status" aria-live="polite" hidden={!note}>
        {note?.text}
      </p>
    </form>
  )
}
