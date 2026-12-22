import { Link } from 'react-router-dom'
import { SITE_IMAGES as IMG } from '../../assets/images'
import { STORY_VIDEO_POSTER, useStoryVideo } from '../../components/useStoryVideo'

export default function StorySection() {
  const video = useStoryVideo()

  return (
    <section className="story" id="story" aria-labelledby="story-h">
      <div className="wrap">
        <figure className="story-photo">
          <img src={IMG.founderWithMother} alt="Timothy Muia with his mother Peninnah outside the family home in Ukambani" loading="lazy" />
        </figure>
        <div>
          <h2 id="story-h">It started with my mother’s journey to Nairobi.</h2>
          <p className="lede">
            I grew up in a village in Ukambani. About thirty years ago my mother needed to see a specialist. The nearest one was in Nairobi, five hours away.
          </p>
          <p>
            That journey stayed with me. After secondary school I left Kenya for the United States, where I trained as a physician and earned my MPH at Columbia University’s Mailman School of Public Health.
          </p>
          <p>
            I stepped away from clinical practice to build what my mother didn’t have: a health system where good care is close to home and nobody’s story is lost between one clinic and the next. Since February 2026 I have been in Kenya, building it with the communities we will serve.
          </p>
          <p className="sig">Dr. Timothy Muia, MD, MPH<span>Founder and Chief Executive Officer</span></p>
          <Link className="more" to="/about">Read the full story</Link>

          <button className="video" {...video.triggerProps} aria-label="Play video: Timothy on why JP Muia exists">
            <img src={STORY_VIDEO_POSTER} alt="" loading="lazy" />
            <span className="play" aria-hidden="true" />
            <span className="video-label">Timothy on why JP Muia exists</span>
          </button>
          {video.modal}
        </div>
      </div>
    </section>
  )
}
