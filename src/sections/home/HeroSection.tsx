import { Link } from 'react-router-dom'
import { SITE_IMAGES as IMG } from '../../assets/images'
import { useStoryVideo } from '../../components/useStoryVideo'

export default function HeroSection() {
  const video = useStoryVideo()

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-h">
        <picture className="hero-shot">
          <img src={IMG.heroScreening} alt="A JP Muia clinician taking a woman’s blood pressure at a community health session" fetchPriority="high" decoding="async" />
        </picture>
        <div className="wrap">
          <h1 id="hero-h">Africa’s first AI-smart health system.</h1>
          <p className="hero-sub">
            Every patient known, seen, and never lost. Five levels of care, from the village to the tertiary centre, on one record for the four million people of Machakos, Kitui and Makueni.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-light" to="/#what">See the plan</Link>
            <button className="hero-watch" {...video.triggerProps}>
              <span className="play-sm" aria-hidden="true" />
              Watch our story
            </button>
          </div>
          <p className="hero-date">First clinic opens <b>January 2027</b></p>
        </div>
        <p className="shotnote">Community health session at AIC Kathiiani, Makueni County.</p>
      </section>
      {video.modal}
    </>
  )
}
