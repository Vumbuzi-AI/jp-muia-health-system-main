import '../styles/jp.css'
import PartnerSection from '../sections/home/PartnerSection'
import { CONTACT_EMAIL, PHONE_KE, PHONE_US, POSTAL_ADDRESS } from '../lib/contact'

export default function ContactUs() {
  return (
    <div className="jp">
      <section className="page-head" aria-labelledby="contact-page-h">
        <div className="wrap">
          <h1 id="contact-page-h">Contact us</h1>
          <p className="lede">Dr. Timothy Muia reads every enquiry himself and replies within two working days.</p>
          <ul className="channels">
            <li><b>Email</b><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><b>Kenya</b><a href={PHONE_KE.href}>{PHONE_KE.display}</a></li>
            <li><b>United States</b><a href={PHONE_US.href}>{PHONE_US.display}</a></li>
            <li><b>Post</b>{POSTAL_ADDRESS}</li>
          </ul>
        </div>
      </section>
      <PartnerSection />
    </div>
  )
}
