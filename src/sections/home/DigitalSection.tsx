import { SITE_IMAGES as IMG } from '../../assets/images'

const FEATURES = [
  { title: 'One record', text: 'Paperless from the start, with fingerprint ID. The record follows the patient from the village to the hospital and back home.' },
  { title: 'AI in the workflow', text: 'Used for triage, diagnosis, prescribing, clinical notes, follow-up and research, with clinicians making the decisions.' },
  { title: 'The hospital on your phone', text: 'Book a visit, message your care team, and see your results and full record.' },
  { title: 'Care that follows you home', text: 'Community health promoters and transport vans running fixed routes between the villages and the clinic.' },
  { title: 'Cashless', text: 'M-PESA and card only, so every payment is recorded.' },
  { title: 'Our own software', text: 'Built on open source. We own the record and the data, with no vendor lock-in.' },
]

export default function DigitalSection() {
  return (
    <section className="digital on-dark" id="digital" aria-labelledby="digital-h">
      <div className="wrap">
        <h2 id="digital-h">Built digital from day one.</h2>
        <ul className="cols3">
          {FEATURES.map(f => <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>)}
        </ul>

        <div className="register">
          <figure>
            <img src={IMG.registerReading} alt="A JP Muia team member taking a woman’s blood pressure while others wait beside the register" loading="lazy" />
          </figure>
          <div>
            <h3 className="sub-h">The record has already started</h3>
            <p>
              Most of the 7,300 people we have reached are already in our register, with name, ward and phone number, recorded with written consent under Kenya’s Data Protection Act.
            </p>
            <p>
              Everyone screened for blood pressure or diabetes gets a call back, and 25 people have been referred on to neurology, primary care and oncology. When the clinic opens, these entries become its first patient records.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
