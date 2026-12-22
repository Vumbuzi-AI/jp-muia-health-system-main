import { SITE_IMAGES as IMG } from '../../assets/images'

const STATS = [
  { value: '7,300', label: 'people reached this year across Machakos, Kitui and Makueni' },
  { value: '55', label: 'women screened in three hours at AIC Kathiiani, Kiu DCC, on 1 December' },
  { value: '~20', label: 'of them had raised blood pressure' },
  { value: '176/113', label: 'the highest reading that afternoon' },
]

const PHOTOS = [
  { src: IMG.screeningKathiiani, alt: 'A JP Muia team member taking a woman’s blood pressure at a community health session', caption: 'Screening at AIC Kathiiani, Kiu DCC.' },
  { src: IMG.communityRegister, alt: 'Women writing names and readings into the JP Muia community register', caption: 'Names, villages and readings go into the register.' },
  { src: IMG.clinicalOfficerScreening, alt: 'A clinical officer screening a woman with a blood pressure machine', caption: 'Ruth Mwende, Makueni County clinical officer, screening with our team.' },
]

export default function LighthouseSection() {
  return (
    <section className="lh" id="lighthouse" aria-labelledby="lh-h">
      <div className="wrap">
        <h2 id="lh-h">The Lighthouse clinic opens in January 2027.</h2>

        <figure className="lh-hero">
          <div className="shot"><img src={IMG.clinicBuilding} alt="The clinic building allocated to JP Muia at Konza Technopolis" loading="lazy" /></div>
          <figcaption>The building allocated to us by the Konza Technopolis Development Authority.</figcaption>
        </figure>

        <div className="two-col">
          <div>
            <p className="lede">
              A Level IV clinic, built to test the operating model, the payer mix and real demand before a hospital is built behind it.
            </p>
            <p>
              It is also the first clinic on the technopolis. Konza has a growing workforce and nowhere on site to see a doctor, and its board asked us to open one. Registration and fit-out are under way.
            </p>
          </div>
          <div>
            <h3>What it offers</h3>
            <ul className="plain-list">
              <li>General practice, dental, obstetrics and gynaecology</li>
              <li>Laboratory, pharmacy, X-ray and ultrasound</li>
              <li>ECG heart screening</li>
              <li>Four dialysis stations</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-h">The demand is already there</h3>
        <ul className="lh-stats">
          {STATS.map(s => <li key={s.value}><b>{s.value}</b><span>{s.label}</span></li>)}
        </ul>
        <p>
          Fewer than one in six Kenyans with hypertension know they have it. The women at AIC Kathiiani weren’t unwell and hadn’t come for care; they were found because someone brought a blood pressure machine. Everyone above 140 systolic is being followed up, and each session adds names, villages and readings to a register that will fill the clinic from the day it opens.
        </p>

        <div className="lh-row">
          {PHOTOS.map(p => (
            <figure key={p.caption}>
              <div className="shot"><img src={p.src} alt={p.alt} loading="lazy" /></div>
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
