import { SITE_IMAGES as IMG } from '../../assets/images'

const PARTNERS = [
  'Medtronic',
  'Oliver Wyman',
  'Columbia University Mailman School of Public Health',
  'DeSales University',
  'Iona University LaPenta School of Business',
  'Konza Technopolis',
]

const DONE = [
  { title: 'Land and a building at Konza', text: 'Secured for the hospital and the clinic, plus three 40-foot container units at no cost.' },
  { title: 'Medtronic partnership', text: 'Medtronic is running the hospital feasibility study, with Greenfield Africa on the clinic build.' },
  { title: 'Academic partners', text: 'Columbia Mailman, plus MBA capstone teams at DeSales and Iona LaPenta.' },
  { title: 'Community reach', text: '7,300 people reached across Machakos, Kitui and Makueni. Our advisory board has met twice.' },
]

const UNDER_WAY = [
  { title: 'Feasibility findings, 17 December', text: 'Medtronic presents the results of its fieldwork, which began in September.' },
  { title: 'Clinic registration and fit-out', text: 'Level IV registration with the KMPDC, and fit-out of the building at Konza.' },
  { title: 'Independent review', text: 'Oliver Wyman is reviewing the financial model and operating assumptions.' },
]

export default function ProgressSection() {
  return (
    <section className="progress" id="progress" aria-labelledby="progress-h">
      <div className="wrap">
        <h2 id="progress-h">What’s already done.</h2>
        <p className="lede">All of this is in place before the clinic has opened.</p>

        <div className="two-col progress-lists">
          <div>
            <h3>Done</h3>
            <ul className="items">{DONE.map(d => <li key={d.title}><b>{d.title}</b><p>{d.text}</p></li>)}</ul>
          </div>
          <div>
            <h3>Under way this month</h3>
            <ul className="items">{UNDER_WAY.map(d => <li key={d.title}><b>{d.title}</b><p>{d.text}</p></li>)}</ul>
          </div>
        </div>

        <div className="pshots">
          <figure><img src={IMG.konzaSiteWalk} alt="Members of the JP Muia team walking the Konza Technopolis site" loading="lazy" /><figcaption>Walking the site at Konza.</figcaption></figure>
          <figure><img src={IMG.p1520470} alt="The JP Muia team at the Konza Technopolis One Stop Shop" loading="lazy" /><figcaption>At the Konza One Stop Shop.</figcaption></figure>
        </div>

        <p className="partners"><span>Working with</span> {PARTNERS.join(' · ')}</p>
      </div>
    </section>
  )
}
