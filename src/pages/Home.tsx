import '../styles/jp.css'
import HeroSection from '../sections/home/HeroSection'
import StorySection from '../sections/home/StorySection'
import ProblemSection from '../sections/home/ProblemSection'
import SolutionSection from '../sections/home/SolutionSection'
import PlanSection from '../sections/home/PlanSection'
import LighthouseSection from '../sections/home/LighthouseSection'
import HospitalSection from '../sections/home/HospitalSection'
import KonzaSection from '../sections/home/KonzaSection'
import DigitalSection from '../sections/home/DigitalSection'
import ProgressSection from '../sections/home/ProgressSection'
import VisionSection from '../sections/home/VisionSection'
import PeopleSection from '../sections/home/PeopleSection'
import PartnerSection from '../sections/home/PartnerSection'

export default function Home() {
  return (
    <div className="jp">
      <HeroSection />
      <StorySection />
      <ProblemSection />
      <SolutionSection />
      <PlanSection />
      <LighthouseSection />
      <HospitalSection />
      <KonzaSection />
      <DigitalSection />
      <ProgressSection />
      <VisionSection />
      <PeopleSection />
      <PartnerSection />
    </div>
  )
}
