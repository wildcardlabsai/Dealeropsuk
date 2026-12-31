import Hero from '../components/Hero'
import FeatureStrip from '../components/FeatureStrip'
import WebsiteShowcase from '../components/WebsiteShowcase'
import DMSOverview from '../components/DMSOverview'
import Integrations from '../components/Integrations'
import HowItWorks from '../components/home/HowItWorks'
import PlatformPreview from '../components/home/PlatformPreview'
import WebsiteGallery from '../components/home/WebsiteGallery'
import CraShieldSection from '../components/home/CraShieldSection'
import Testimonial from '../components/Testimonial'
import Onboarding from '../components/home/Onboarding'
import HomeFaq from '../components/home/HomeFaq'
import CtaBanner from '../components/ui/CtaBanner'

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <WebsiteShowcase />
      <DMSOverview />
      <Integrations />
      <HowItWorks />
      <PlatformPreview />
      <CraShieldSection />
      <WebsiteGallery />
      <Testimonial />
      <Onboarding />
      <HomeFaq />
      <CtaBanner />
    </>
  )
}
