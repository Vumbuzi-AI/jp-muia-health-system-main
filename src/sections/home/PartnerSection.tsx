import { useState } from 'react'
import EnquiryForm, { type EnquiryTopic } from '../../components/EnquiryForm'

const PATHS: { title: string; body: string; cta: string; topic: EnquiryTopic }[] = [
  {
    title: 'Invest',
    body: 'Equity in the company that owns the system, at proof-of-concept pricing and ahead of the hospital. We’ll send the investor pack, budget and feasibility work.',
    cta: 'Request the investor pack',
    topic: 'Investment',
  },
  {
    title: 'Build with us',
    body: 'For health systems, medical technology companies and universities: joint ventures, equipment partnerships, clinical collaboration and research.',
    cta: 'Start a conversation',
    topic: 'Partnership',
  },
  {
    title: 'Support the work',
    body: 'Philanthropy pays for patients who can’t pay for themselves. Gifts are made through our US foundation, and we will show you where your gift goes.',
    cta: 'Register your interest',
    topic: 'Philanthropy',
  },
]

export default function PartnerSection() {
  const [topic, setTopic] = useState<EnquiryTopic>('Investment')

  // Each path pre-selects its topic, then brings the form into view.
  const choosePath = (next: EnquiryTopic) => {
    setTopic(next)
    document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 400)
  }

  return (
    <section className="banner" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h">Partner with us.</h2>
        <p className="lede">We work with investors, foundations, health systems and technology partners in Africa, Europe, the Middle East and North America.</p>

        <div className="paths">
          {PATHS.map(path => (
            <div className="path" key={path.title}>
              <h3>{path.title}</h3>
              <p>{path.body}</p>
              <button type="button" className="more" onClick={() => choosePath(path.topic)}>{path.cta}</button>
            </div>
          ))}
        </div>

        <div className="enquire" id="enquire">
          <h3>Send us a message</h3>
          <p className="hint">Dr. Timothy Muia reads every enquiry himself and answers within two working days.</p>
          <EnquiryForm topic={topic} onTopicChange={setTopic} />
        </div>
      </div>
    </section>
  )
}
