import Header from './components/Header'
import Hero from './components/Hero'
import FeatureStrip from './components/FeatureStrip'
import WebsiteShowcase from './components/WebsiteShowcase'
import DMSOverview from './components/DMSOverview'
import Integrations from './components/Integrations'
import Testimonial from './components/Testimonial'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import DemoDialog from './components/DemoDialog'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeatureStrip />
        <WebsiteShowcase />
        <DMSOverview />
        <Integrations />
        <Testimonial />
        <FinalCTA />
      </main>
      <Footer />
      <DemoDialog />
    </>
  )
}
