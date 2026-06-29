import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Parent of Grade 10 Student',
    image: '/images/testimonial-1.jpg',
    text: 'Stellar Academy has been transformative for our daughter. The personalized attention, world-class facilities, and emphasis on both academics and character development have helped her grow into a confident, curious young woman. We could not be happier with our choice.',
    rating: 5,
  },
  {
    name: 'Michael Roberts',
    role: 'Parent of Grade 7 & Grade 12 Students',
    image: '/images/testimonial-2.jpg',
    text: 'Having both our children at Stellar has been an incredible experience. The school genuinely cares about each student\'s unique path. The STEM programs are exceptional, and the arts programs have helped our younger child discover a passion for music we never knew existed.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Alumni, Class of 2023',
    image: '/images/testimonial-3.jpg',
    text: 'The years I spent at Stellar Academy shaped who I am today. The teachers challenged me, supported me, and believed in me even when I did not believe in myself. I am now studying Engineering at MIT, and I credit Stellar for building the foundation that made this possible.',
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-container',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div className="max-w-[900px] mx-auto testimonial-container opacity-0">
        <div className="text-center mb-16">
          <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
            Voices of Our Community
          </span>
          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            What Families Say
          </h2>
        </div>

        <div className="glass rounded-[32px] p-8 md:p-12 relative">
          <Quote className="absolute top-8 right-8 w-12 h-12 text-[#00f0ff]/20" />

          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#00f0ff]/30">
              <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="text-white font-sans font-medium text-lg">{t.name}</h4>
              <p className="text-white/50 text-sm font-sans">{t.role}</p>
              <div className="flex gap-1 mt-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#ff7e33] text-[#ff7e33]" />
                ))}
              </div>
            </div>
          </div>

          <p className="text-lg md:text-xl text-white/80 font-sans leading-relaxed mb-8">
            &ldquo;{t.text}&rdquo;
          </p>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-[#00f0ff]' : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
