import Navbar from '@/components/shared/Navbar';
import {
  AnimatedBackground,
  Hero,
  Features,
  HowItWorks,
  Testimonials,
  FAQ,
  Footer,
} from '@/components/landing/LandingComponents';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
