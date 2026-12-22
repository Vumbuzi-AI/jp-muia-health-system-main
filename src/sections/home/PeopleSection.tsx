import { SITE_IMAGES as IMG } from '../../assets/images'

export default function PeopleSection() {
  return (
    <section className="people" id="people" aria-labelledby="people-h">
      <div className="wrap">
                <h2 id="people-h">Leadership</h2>
        <div className="founder">
          <div>
            <h3>Dr. Timothy Muia, MD, MPH</h3>
            <p className="role">Founder and Chief Executive Officer</p>
            <p>A Kenyan-born physician trained in the United States, with an MPH from Columbia University's Mailman School of Public Health. Timothy grew up in Ukambani, speaks Kikamba, and has been working from Kenya since February 2026.</p>
          </div>
        </div>
        <div className="people-shots">
          <figure><img src={IMG.p1520375} alt="JP Muia leadership and partners" loading="lazy" /></figure>
          <figure><img src={IMG.partnersHandshake} alt="JP Muia Health System partners shaking hands" loading="lazy" /></figure>
        </div>

        <div className="groups">
          <div className="group">
            <h3>Board of directors</h3>
            <p>Governance and oversight.</p>
            <ul className="roster">
              <li><strong>Prof. Matilu Mwau</strong><span>Scientific Director, JP Muia; Assistant Director, KEMRI</span></li>
              <li><strong>Prof. Les Funtleyder</strong><span>Professor of healthcare investing, Columbia University</span></li>
              <li><strong>Prof. John Winkleman</strong><span>Director of the consulting practice, Columbia University</span></li>
              <li><strong>Dr. Marion Bergman</strong><span>Johns Hopkins Bloomberg School of Public Health</span></li>
              <li><strong>Arthur Gianelli</strong><span>President and Chief Transformation Officer, One Brooklyn Health</span></li>
              <li><strong>Nyawira Njeru</strong><span>Regional Director for Africa, Hologic</span></li>
              <li><strong>Dr. Christina Hoven</strong><span>Professor of Epidemiology and Psychiatry, Columbia University</span></li>
              <li><strong>Stephen Roy Goodman Jr.</strong><span>Educational consultant, admissions strategist, author and television host</span></li>
            </ul>
          </div>
          <div className="group">
            <h3>Advisory board</h3>
            <p>Leaders from global health care and industry.</p>
            <ul className="roster">
              <li><strong>Edward Ludwig</strong><span>Former Chief Executive Officer, Becton Dickinson</span></li>
              <li><strong>Arthur Collins Jr.</strong><span>Former Chief Executive Officer, Medtronic</span></li>
              <li><strong>Gary Cohen</strong><span>Founder and Chief Executive Officer, Maternal Newborn Health Innovations; formerly Executive Vice President, Becton Dickinson</span></li>
              <li><strong>Sumit Sharma</strong><span>Partner, Oliver Wyman</span></li>
              <li><strong>Peter Mehlape</strong><span>Business structuring and African health care operations</span></li>
              <li><strong>Donna Boles</strong><span>Retired Senior Vice President, Human Resources, Becton Dickinson</span></li>
              <li><strong>Jennifer Luray</strong><span>Senior Vice President, Research!America</span></li>
              <li><strong>Prof. Rosen</strong><span>Professor and researcher, Columbia University</span></li>
            </ul>
          </div>
          <div className="group">
            <h3>Donors</h3>
            <p>Early backers of this work.</p>
            <ul className="roster">
              <li><strong>Edward Ludwig</strong></li>
              <li><strong>Arthur Collins Jr.</strong></li>
              <li><strong>Sophia Shaw</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
