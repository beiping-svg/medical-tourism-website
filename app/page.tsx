import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MedicalHubsSection } from "@/components/medical-hubs-section"
import { ServicesSection } from "@/components/services-section"
import { HospitalsSection } from "@/components/hospitals-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Fixed Header */}
      <Header />
      
      {/* Main Content with padding for fixed header */}
      <main className="pt-16 lg:pt-20">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Medical Hubs / Cities Section */}
        <MedicalHubsSection />
        
        {/* Services Section */}
        <ServicesSection />
        
        {/* Featured Hospitals */}
        <HospitalsSection />
        
        {/* Call to Action */}
        <CTASection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
