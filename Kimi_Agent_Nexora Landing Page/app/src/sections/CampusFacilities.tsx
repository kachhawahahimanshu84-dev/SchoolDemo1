import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  { name: 'Robotics Lab', image: '/images/facility-robotics.jpg', size: 'large' },
  { name: 'Amphitheater', image: '/images/facility-amphitheater.jpg', size: 'medium' },
  { name: 'Science Center', image: '/images/facility-science.jpg', size: 'medium' },
  { name: 'Library', image: '/images/facility-library.jpg', size: 'tall' },
  { name: 'Art Studio', image: '/images/facility-arts.jpg', size: 'medium' },
  { name: 'Swimming Pool', image: '/images/facility-swimming.jpg', size: 'medium' },
  { name: 'Auditorium', image: '/images/facility-auditorium.jpg', size: 'large' },
];

export default function CampusFacilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 90%' },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6" id="facilities">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
              Infrastructure
            </span>
            <h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
              style={{ letterSpacing: '-0.02em' }}
            >
              Campus Facilities
            </h2>
          </div>
          <p className="text-white/60 max-w-md mt-4 md:mt-0 font-sans">
            World-class facilities designed to inspire creativity, foster innovation,
            and support every aspect of student development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-[220px]">
          {facilities.map((f, i) => {
            const colSpan = f.size === 'large' ? 'md:col-span-2' : '';
            const rowSpan = f.size === 'tall' ? 'md:row-span-2' : '';

            return (
              <div
                key={f.name}
                ref={(el) => { cardsRef.current[i] = el; }}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer opacity-0 ${colSpan} ${rowSpan}`}
              >
                <img
                  src={f.image}
                  alt={f.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-white">{f.name}</h3>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 60px rgba(0,240,255,0.15)' }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
