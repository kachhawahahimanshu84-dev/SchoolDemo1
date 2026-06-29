import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import BlueprintGrid from '@/components/BlueprintGrid';
import MagneticButton from '@/components/MagneticButton';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.2 });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.2'
      );

    // Floating animation for scroll indicator
    gsap.to(scrollIndicatorRef.current, {
      y: 10,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: 'sine.inOut',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Three.js Blueprint Grid Background */}
      <BlueprintGrid />

      {/* Radial vignette overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, #0d1117 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1
          ref={titleRef}
          className="font-serif text-[12vw] md:text-[8vw] lg:text-[6vw] text-white leading-[1] mb-6 opacity-0"
          style={{ letterSpacing: '-0.03em' }}
        >
          Design Your Future
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10 font-sans leading-relaxed opacity-0"
        >
          A curriculum built on discovery, driven by curiosity, and housed within an ecosystem of innovation.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
          <MagneticButton variant="primary" size="lg">
            Begin Your Journey
            <ArrowRight className="w-5 h-5" />
          </MagneticButton>
          <MagneticButton variant="outline" size="lg">
            Explore Campus
          </MagneticButton>
        </div>

        {/* Stats Floating Cards */}
        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {[
            { value: '98%', label: 'Graduation Rate' },
            { value: '45+', label: 'Nationalities' },
            { value: '12:1', label: 'Student Ratio' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300"
            >
              <div className="text-2xl md:text-3xl font-serif text-white mb-1">
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs text-white/50 uppercase tracking-wider font-sans">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0"
      >
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-widest font-sans">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  );
}
