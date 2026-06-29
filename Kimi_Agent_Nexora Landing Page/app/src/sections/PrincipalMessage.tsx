import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PrincipalMessage() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: -60, scale: 0.95 },
        {
          opacity: 1, x: 0, scale: 1, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 1, delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative opacity-0">
            <div className="relative rounded-[32px] overflow-hidden aspect-[3/4] max-w-md mx-auto">
              <img
                src="/images/principal.jpg"
                alt="Dr. James Mitchell, Principal"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 md:right-8 glass rounded-2xl p-4">
              <p className="text-xs text-[#00f0ff] uppercase tracking-wider font-sans">Principal</p>
              <p className="text-white font-serif text-lg">Dr. James Mitchell</p>
              <p className="text-white/50 text-xs font-sans">Ph.D. Education, Harvard</p>
            </div>
          </div>

          {/* Quote */}
          <div ref={textRef} className="opacity-0">
            <Quote className="w-12 h-12 text-[#00f0ff]/30 mb-6" />
            <blockquote
              className="font-serif text-2xl md:text-3xl lg:text-4xl text-white leading-[1.2] mb-8"
              style={{ letterSpacing: '-0.02em' }}
            >
              Education is not the filling of a pail, but the lighting of a fire. Here at Stellar Academy,
              we kindle that flame in every student, guiding them to discover their own brilliance.
            </blockquote>
            <p className="text-white/60 font-sans leading-relaxed">
              For over two decades, I have had the privilege of witnessing young minds transform into
              visionary leaders. Our commitment to excellence, innovation, and compassion creates an
              environment where every student can thrive. We don&apos;t just prepare students for exams;
              we prepare them for life.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#00f0ff]" />
              <span className="text-[#00f0ff] text-sm font-sans">Since 2008</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
