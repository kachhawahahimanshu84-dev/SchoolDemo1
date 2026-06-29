import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Music, Dumbbell, Microscope, Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const activities = [
  { icon: Microscope, label: 'STEM Programs' },
  { icon: Palette, label: 'Visual Arts' },
  { icon: Music, label: 'Performing Arts' },
  { icon: Dumbbell, label: 'Athletics' },
];

export default function StudentLife() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-6" id="campus">
      <div
        className="relative w-full max-w-[1400px] mx-auto rounded-[40px] overflow-hidden"
        style={{ height: 'clamp(500px, 80vh, 800px)' }}
      >
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage: 'url(/images/facility-sports.jpg)',
          }}
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117]/80 to-transparent" />

        {/* Content Card */}
        <div
          ref={cardRef}
          className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-md opacity-0"
        >
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#00f0ff]/20 flex items-center justify-center">
                <Play className="w-4 h-4 text-[#00f0ff] ml-0.5" />
              </div>
              <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans">
                Campus Life
              </span>
            </div>

            <h3
              className="font-serif text-3xl md:text-4xl text-white mb-4"
              style={{ letterSpacing: '-0.02em' }}
            >
              Beyond the Classroom
            </h3>

            <p className="text-white/70 text-base leading-relaxed font-sans mb-6">
              Discover a vibrant community where athletics, arts, and innovation converge
              to shape well-rounded global leaders. Our extracurricular programs are
              designed to ignite passions and develop essential life skills.
            </p>

            <div className="flex flex-wrap gap-3">
              {activities.map((a) => (
                <div
                  key={a.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10"
                >
                  <a.icon className="w-4 h-4 text-[#00f0ff]" />
                  <span className="text-xs text-white/80 font-sans">{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
