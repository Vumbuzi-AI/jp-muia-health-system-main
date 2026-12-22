import { SITE_IMAGES as IMG } from '../../assets/images'
import KonzaMap from './KonzaMap'

const FACTS = [
  { title: 'Land and a building', text: 'Konza has provided the land for the hospital and the building for the clinic.' },
  { title: 'Special economic zone', text: 'Import and tax treatment that a new private hospital in Kenya can’t otherwise get.' },
  { title: 'One hour from Nairobi', text: 'On the A109, with Konza’s own station on the standard gauge railway.' },
  { title: 'A growing population', text: 'About 2,000 people on site today and 250,000 planned by 2030.' },
  { title: 'Three universities', text: 'KAIST, the Open University of Kenya and Riara are all on the technopolis.' },
  { title: 'A national flagship', text: 'Part of Vision 2030, so our counterpart is the government’s development authority.' },
]

export default function KonzaSection() {
  return (
    <section className="why-konza" id="konza" aria-labelledby="konza-h">
      <div className="wrap">
        <h2 id="konza-h">Why Konza Technopolis.</h2>
        <div className="konza-top">
          <p className="lede">
            Konza is Kenya’s first smart city and a government flagship project, 65 km from Nairobi on the Mombasa road. It gives us land, standing, digital infrastructure and a catchment no site in Nairobi could offer.
          </p>
          <figure className="corridor">
            <KonzaMap />
            <figcaption>On the A109 Nairobi–Mombasa highway.</figcaption>
          </figure>
        </div>
        <ul className="cols3 facts">
          {FACTS.map(f => <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>)}
        </ul>
        <figure className="kshots">
          <img className="ks-wide" src={IMG.konzaAerialNight} alt="Aerial view of Konza Technopolis at night, its road grid lit end to end" loading="lazy" decoding="async" />
          <div className="ks-row ks-row--3">
            <img src={IMG.p1580060} alt="The Silicon Savannah sign at Konza Technopolis" loading="lazy" decoding="async" />
            <img src={IMG.p1580075} alt="The Konza Technopolis identity sign" loading="lazy" decoding="async" />
            <img src={IMG.konzaRoad} alt="A finished Konza road with street lighting and completed buildings beyond" loading="lazy" decoding="async" />
          </div>
          <figcaption>Konza, the “Silicon Savannah”. Roads, power, street lighting and fibre are already in the ground.</figcaption>
        </figure>
      </div>
    </section>
  )
}
