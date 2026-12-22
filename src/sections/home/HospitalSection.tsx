import { Link } from 'react-router-dom'
import { SITE_IMAGES as IMG } from '../../assets/images'

const ADDS = [
  { title: 'Inpatient and acute care', text: 'General and acute beds on the same record and transport routes as the clinic, so the trip to Nairobi stops being the only option.' },
  { title: 'Specialist care', text: 'Cardiovascular, neurology, renal, stroke and cancer services, added to a running hospital rather than built as a standalone centre.' },
  { title: 'Teaching and research', text: 'A real patient population with a complete digital record from day one, which is what a clinical trials site needs.' },
]

export default function HospitalSection() {
  return (
    <section className="hosp" id="hospital" aria-labelledby="hosp-h">
      <div className="wrap">
        <h2 id="hosp-h">The JP Muia Medical Center.</h2>
        <p className="lede">
          For anything complex, such as a cardiac event, a cancer diagnosis or a difficult birth, almost everyone in the three counties still travels to Nairobi. The hospital is built so they don’t have to.
        </p>
        <p>
          200 beds, general and acute, inside the special economic zone at Konza. Groundbreaking is planned for January 2028 and the first patient for 2030. Medtronic Integrated Health Solutions is running the feasibility study.
        </p>

        <figure className="hosp-shot">
          <img src={IMG.hospitalSiteTeam} alt="The JP Muia team standing on the open ground at Konza where the hospital will be built" loading="lazy" />
          <figcaption>On the ground where the hospital will be built, Konza Technopolis, December 2026.</figcaption>
        </figure>
        <div className="lh-row hosp-row">
          <figure><div className="shot"><img src={IMG.hospitalSiteWalk} alt="The team walking the hospital site at Konza Technopolis" loading="lazy" /></div><figcaption>Walking the site.</figcaption></figure>
          <figure><div className="shot"><img src={IMG.medtronicAtKonza} alt="The Medtronic Integrated Health Solutions team with JP Muia at Konza Technopolis" loading="lazy" /></div><figcaption>Medtronic Integrated Health Solutions at Konza during the feasibility study.</figcaption></figure>
        </div>

        <div className="ai-native">
          <div>
            <h3 className="sub-h">AI-native from the first line drawn</h3>
            <p>
              Artificial intelligence is planned into the hospital from the beginning, supporting how clinicians diagnose, decide, record and follow up. Clinicians make the decisions.
            </p>
          </div>
          <ol className="ai-list">
            <li><span>01</span>Clinical workflows</li>
            <li><span>02</span>Advanced diagnostics</li>
            <li><span>03</span>Connected patient records</li>
          </ol>
        </div>

        <ul className="cols3">
          {ADDS.map(a => <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p></li>)}
        </ul>

        <div className="research">
          <div>
            <h3 className="sub-h">Research led from Africa</h3>
            <p>
              Kenyan patients are prescribed medicines tested almost entirely on other populations, and Kenyan researchers rarely lead the studies. Alongside care, we are building a clinical trials and real-world evidence platform so that African patients are part of the science and African researchers lead it.
            </p>
            <p>
              Prof. Matilu Mwau, Senior Scientist at the Kenya Medical Research Institute, leads this work. We are looking for academic health systems to partner on training, research and trials.
            </p>
            <Link className="more" to="/#contact">Talk to us about research</Link>
          </div>
          <figure className="ratio">
            <figcaption>Africa’s share of the world total</figcaption>
            <ul>
              <li><span className="rl">Disease burden</span><span className="rt"><i style={{ width: '25%' }} /></span><span className="rv">~25%</span></li>
              <li><span className="rl">Clinical trials</span><span className="rt"><i style={{ width: '1%' }} /></span><span className="rv">~1%</span></li>
            </ul>
          </figure>
        </div>
      </div>
    </section>
  )
}
