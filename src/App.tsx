import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

export default function App() {
  return (
    <main
      className="min-h-screen bg-[#0C0C0C] font-sans text-[#D7E2EA]"
      style={{ overflowX: 'clip', backgroundColor: '#0C0C0C' }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </main>
  );
}
