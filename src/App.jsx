import Preloader from './components/ui/Preloader';
import NewsTicker from './components/layout/NewsTicker';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import StatsSection from './components/sections/StatsSection';
import WhoWeAreSection from './components/sections/WhoWeAreSection';
import ServicesSection from './components/sections/ServicesSection';
import RelatedServicesSection from './components/sections/RelatedServicesSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import FaqSection from './components/sections/FaqSection';
import ConsultationCtaSection from './components/sections/ConsultationCtaSection';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f5f4] text-[#344948] font-sans-inter">
      <Preloader />
      <NewsTicker />
      <Navbar />

      <main>
        <HeroSection />
        <StatsSection />
        <WhoWeAreSection />
        <ServicesSection />
        <RelatedServicesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqSection />
        <ConsultationCtaSection />
      </main>

      <Footer />
    </div>
  );
}
