import { Link } from 'react-router-dom'
import { SITE_IMAGES } from '../assets/images'
import { CONTACT_EMAIL, PHONE_KE, PHONE_US, POSTAL_ADDRESS } from '../lib/contact'
import './Footer.css'

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Who we are',
    links: [
      { label: 'Our story', to: '/about' },
      { label: 'Leadership', to: '/#people' },
      { label: 'Vision and values', to: '/#vision' },
    ],
  },
  {
    title: 'What we’re building',
    links: [
      { label: 'The plan', to: '/#what' },
      { label: 'The clinic', to: '/#lighthouse' },
      { label: 'The hospital', to: '/#hospital' },
      { label: 'Why Konza', to: '/#konza' },
      { label: 'Progress', to: '/#progress' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Programmes', to: '/services' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Contact us', to: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__inner">
        <div className="foot-top">
          <div>
            <Link to="/#top" className="foot-logo" aria-label="JP Muia Health System home">
              <img src={SITE_IMAGES.logo} alt="J.P. Muia Medicine" width={155} height={48} />
            </Link>
            <p>A connected health system for Machakos, Kitui and Makueni, based at Konza Technopolis, Kenya.</p>
          </div>

          {COLUMNS.map(col => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map(link => (
                  <li key={link.label}><Link to={link.to}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={PHONE_KE.href}>{PHONE_KE.display}</a></li>
              <li><a href={PHONE_US.href}>{PHONE_US.display}</a></li>
              <li>{POSTAL_ADDRESS}</li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <p>
            © {new Date().getFullYear()} JP Muia Health System. JP Muia Health Systems Inc. (Delaware) and J.P. Muia Medical Center Ltd (Kenya).
          </p>
        </div>
      </div>
    </footer>
  )
}
