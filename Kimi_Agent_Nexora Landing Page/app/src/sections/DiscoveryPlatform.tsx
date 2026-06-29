import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import QuantumOrbit from '@/components/QuantumOrbit';
import { Zap, Users, Box, Archive, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Users, label: 'Real-time Collaboration', color: '#00f0ff' },
  { icon: Box, label: 'Immersive STEM Modules', color: '#a3ff12' },
  { icon: Archive, label: 'Global Cultural Archives', color: '#ff7e33' },
];

export default function DiscoveryPlatform() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const scrollVelocityRef = useRef(0);
  const [activeFeature, setActiveFeature] = useState(0);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 min-h-screen overflow-hidden"
      id="admissions"
    >
      <QuantumOrbit scrollVelocityRef={scrollVelocityRef} />

      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-16">
        {/* Text Content */}
        <div ref={textRef} className="lg:w-1/2 opacity-0">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-5 h-5 text-[#00f0ff]" />
            <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans">
              Technology
            </span>
          </div>

          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8"
            style={{ letterSpacing: '-0.02em' }}
          >
            Stellar Learning Interface
          </h2>

          <p className="text-lg text-white/70 leading-relaxed font-sans mb-10 max-w-lg">
            Access our proprietary digital ecosystem where every subject connects.
            Manipulate variables in real-time, explore historical simulations, and
            visualize complex scientific models in 3D space.
          </p>

          <div className="space-y-4">
            {features.map((f, i) => (
              <button
                key={f.label}
                onClick={() => setActiveFeature(i)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group text-left ${
                  activeFeature === i
                    ? 'bg-white/10 border border-white/20'
                    : 'bg-transparent border border-transparent hover:bg-white/5'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: `${f.color}15` }}
                >
                  <f.icon className="w-5 h-5" style={{ color: f.color }} />
                </div>
                <span className="text-white font-sans flex-1">{f.label}</span>
                <ChevronRight
                  className={`w-5 h-5 transition-all ${
                    activeFeature === i ? 'text-white translate-x-0' : 'text-white/30 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                />
              </button>
            ))}
          </div>

          <p className="text-xs text-white/30 mt-8 font-sans">
            Click any feature above to interact with the 3D visualization. Click anywhere on the orb to trigger a burst effect.
          </p>
        </div>

        {/* Orb Container (spacer for desktop) */}
        <div className="lg:w-1/2 h-[400px] lg:h-[600px]" />
      </div>
    </section>
  );
}
