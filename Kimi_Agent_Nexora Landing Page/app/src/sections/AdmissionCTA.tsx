import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '@/components/MagneticButton';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AdmissionCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div
        ref={contentRef}
        className="max-w-[1000px] mx-auto relative rounded-[40px] overflow-hidden opacity-0"
        style={{
          background: 'linear-gradient(135deg, rgba(0,240,255,0.08) 0%, rgba(163,255,18,0.05) 100%)',
          boxShadow: '0 0 80px rgba(0,240,255,0.1), inset 0 0 0 1px rgba(255,255,255,0.1)',
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute -top-32 -right-32 w-64 h-64 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #00f0ff 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #a3ff12 0%, transparent 70%)' }}
        />

        <div className="relative z-10 p-12 md:p-20 text-center">
          <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-6 block">
            Admissions Open
          </span>

          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6"
            style={{ letterSpacing: '-0.02em' }}
          >
            Begin Your Journey
          </h2>

          <p className="text-lg text-white/70 max-w-xl mx-auto mb-10 font-sans leading-relaxed">
            Applications for the 2026-2027 academic year are now open. Join a community
            of curious minds and embark on a transformative educational experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <MagneticButton variant="primary" size="lg">
              Apply Now
              <ArrowRight className="w-5 h-5" />
            </MagneticButton>
            <MagneticButton variant="outline" size="lg">
              Download Prospectus
            </MagneticButton>
          </div>

          {/* Contact Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/50 font-sans">
            <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-[#00f0ff] transition-colors">
              <Phone className="w-4 h-4" />
              +1 (234) 567-890
            </a>
            <a href="mailto:admissions@stellar.edu" className="flex items-center gap-2 hover:text-[#00f0ff] transition-colors">
              <Mail className="w-4 h-4" />
              admissions@stellar.edu
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              123 Academy Drive, NY
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
