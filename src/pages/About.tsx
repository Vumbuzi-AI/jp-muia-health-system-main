import { Link } from 'react-router-dom'
import '../styles/jp.css'
import { SITE_IMAGES as IMG } from '../assets/images'
import VisionSection from '../sections/home/VisionSection'
import PlanSection from '../sections/home/PlanSection'

export default function About() {
  return (
    <div className="jp">
      <figure className="s-hero">
        <img src={IMG.founderWithMother} alt="Timothy Muia with his mother Peninnah outside the family home in Ukambani" fetchPriority="high" />
        <div className="wrap">
          <h1>It started with my mother’s journey to Nairobi.</h1>
          <p className="by">Dr. Timothy Muia, MD, MPH, Founder and Chief Executive Officer</p>
        </div>
      </figure>

      <article className="read" aria-label="Our story">
        <div className="wrap">
          <p className="open">
            I grew up in a village in Ukambani. About thirty years ago my mother needed to see a specialist. The nearest one was in Nairobi, five hours away.
          </p>
          <p>That journey stayed with me. After secondary school I left Kenya for the United States, where I trained as a physician. Along the way I earned my MPH at Columbia University’s Mailman School of Public Health.</p>
          <p>I stepped away from clinical practice to build what my mother didn’t have: a health system where good care is close to home, where every patient is known, and where nobody’s story is lost between one clinic and the next.</p>

          <h2>What we are building</h2>
          <p>
            JP Muia Health System serves the four million people of Machakos, Kitui and Makueni, three counties with no specialist referral centre between them. It is African-led and built on the ground in Kenya by people from the communities it serves.
          </p>
          <p>
            It is designed as a system rather than a single hospital: five levels of care on one record, from the village to the tertiary centre. The first clinic, the Lighthouse, opens at Konza Technopolis in January 2027. We also want Africa to produce its own medical research instead of relying on studies done elsewhere.
          </p>

          <h2>Working from Kenya</h2>
          <p>Since February 2026 I have been in Kenya, building JP Muia with the communities we will serve. I grew up speaking Kikamba, and most of our work so far has been in the villages: screening, registering patients and calling them back.</p>
          <p className="sig">Dr. Timothy Muia</p>

          <figure className="read-photo">
            <img src={IMG.p1580102} alt="The JP Muia team exploring technology at Konza Technopolis" loading="lazy" />
            <figcaption>The JP Muia team at Konza Technopolis.</figcaption>
          </figure>
        </div>
      </article>

      <PlanSection />
      <VisionSection />

      <section className="s-end" aria-labelledby="about-end-h">
        <div className="wrap">
          <h2 className="mark" id="about-end-h">Work with us.</h2>
          <p>We work with investors, foundations, health systems and technology partners in Africa, Europe, the Middle East and North America.</p>
          <Link className="btn btn-light" to="/contact">Get in touch</Link>
        </div>
      </section>
    </div>
  )
}
