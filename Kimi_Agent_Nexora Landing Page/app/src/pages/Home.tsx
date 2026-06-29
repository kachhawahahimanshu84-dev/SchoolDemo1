import { useState, useCallback, useRef, useEffect } from 'react';
import { useLenis } from '@/hooks/useLenis';
import LoadingScreen from '@/components/LoadingScreen';
import ScrollProgress from '@/components/ScrollProgress';
import AnnouncementBar from '@/sections/AnnouncementBar';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import Introduction from '@/sections/Introduction';
import WhyChooseUs from '@/sections/WhyChooseUs';
import StudentLife from '@/sections/StudentLife';
import DiscoveryPlatform from '@/sections/DiscoveryPlatform';
import CampusFacilities from '@/sections/CampusFacilities';
import PhotoGallery from '@/sections/PhotoGallery';
import PrincipalMessage from '@/sections/PrincipalMessage';
import UpcomingEvents from '@/sections/UpcomingEvents';
import Testimonials from '@/sections/Testimonials';
import AdmissionCTA from '@/sections/AdmissionCTA';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const scrollVelocityRef = useRef(0);

  useLenis();

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Track scroll velocity for quantum orbit
  useEffect(() => {
    let lastScroll = 0;
    const onScroll = () => {
      const current = window.scrollY;
      scrollVelocityRef.current = (current - lastScroll) * 0.01;
      lastScroll = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <WhyChooseUs />
        <StudentLife />
        <DiscoveryPlatform />
        <CampusFacilities />
        <PhotoGallery />
        <PrincipalMessage />
        <UpcomingEvents />
        <Testimonials />
        <AdmissionCTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
