import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AboutSection from './components/sections/AboutSection'
import AdmissionsSection from './components/sections/AdmissionsSection'
import GallerySection from './components/sections/GallerySection'
import HeroSection from './components/sections/HeroSection'
import ProgramsSection from './components/sections/ProgramsSection'
import StatsSection from './components/sections/StatsSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import WhyChooseUsSection from './components/sections/WhyChooseUsSection'
import {
  aboutCards,
  accreditationLogos,
  admissionsHighlights,
  galleryImages,
  heroHighlights,
  navLinks,
  programs,
  quickLinks,
  schoolInfo,
  socialLinks,
  stats,
  testimonials,
  whyChooseUs,
} from './data/siteContent'

function App() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top_right,_rgba(143,169,194,0.22),_transparent_42%),radial-gradient(circle_at_top_left,_rgba(183,154,99,0.16),_transparent_36%)]" />
      <Navbar links={navLinks} schoolName={schoolInfo.name} />
      <main>
        <HeroSection
          accreditationLogos={accreditationLogos}
          heroHighlights={heroHighlights}
          schoolName={schoolInfo.name}
        />
        <AboutSection aboutCards={aboutCards} schoolInfo={schoolInfo} />
        <ProgramsSection programs={programs} />
        <StatsSection stats={stats} />
        <WhyChooseUsSection items={whyChooseUs} />
        <GallerySection images={galleryImages} />
        <TestimonialsSection testimonials={testimonials} />
        <AdmissionsSection highlights={admissionsHighlights} />
      </main>
      <Footer
        quickLinks={quickLinks}
        schoolInfo={schoolInfo}
        socialLinks={socialLinks}
      />
    </div>
  )
}

export default App
