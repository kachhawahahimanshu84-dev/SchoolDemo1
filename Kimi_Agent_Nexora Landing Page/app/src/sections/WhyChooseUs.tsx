import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Globe, Lightbulb, Users, BookOpen, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: GraduationCap,
    title: 'World-Class Faculty',
    desc: 'Learn from internationally acclaimed educators with decades of combined experience across prestigious institutions.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    desc: 'Our diverse student body represents over 45 nationalities, creating a rich multicultural learning environment.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation First',
    desc: 'Cutting-edge STEM labs, maker spaces, and technology integration prepare students for the future.',
  },
  {
    icon: Users,
    title: 'Small Class Sizes',
    desc: 'With a 12:1 student-to-teacher ratio, every student receives personalized attention and mentorship.',
  },
  {
    icon: BookOpen,
    title: 'Holistic Curriculum',
    desc: 'Balance rigorous academics with arts, athletics, and community service for well-rounded development.',
  },
  {
    icon: Award,
    title: 'Proven Excellence',
    desc: '98% graduation rate with alumni attending top universities worldwide including Ivy League institutions.',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6" id="programs">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-20">
          <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
            Our Advantages
          </span>
          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Why Choose Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="group glass rounded-3xl p-8 hover:bg-white/5 transition-all duration-500 hover:-translate-y-2 opacity-0"
              style={{
                boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 40px rgba(0,0,0,0.3)',
              }}
            >
              <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/10 flex items-center justify-center mb-6 group-hover:bg-[#00f0ff]/20 transition-colors">
                <f.icon className="w-6 h-6 text-[#00f0ff]" />
              </div>
              <h3 className="font-serif text-xl text-white mb-3">{f.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed font-sans">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
