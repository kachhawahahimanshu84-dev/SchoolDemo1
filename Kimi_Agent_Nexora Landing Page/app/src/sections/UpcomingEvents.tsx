import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    date: 'AUG 15',
    year: '2026',
    title: 'Open House & Campus Tour',
    desc: 'Experience our world-class facilities and meet our faculty. Guided tours available all day.',
    location: 'Main Campus',
    featured: true,
  },
  {
    date: 'SEP 02',
    year: '2026',
    title: 'Autumn Semester Begins',
    desc: 'First day of the new academic year. Welcome assembly at 9:00 AM.',
    location: 'Grand Auditorium',
    featured: false,
  },
  {
    date: 'SEP 18',
    year: '2026',
    title: 'Science & Innovation Fair',
    desc: 'Student projects showcasing cutting-edge research and creative problem-solving.',
    location: 'Science Center',
    featured: false,
  },
  {
    date: 'OCT 05',
    year: '2026',
    title: 'International Cultural Day',
    desc: 'Celebrate our diverse community with food, performances, and exhibitions.',
    location: 'Campus Grounds',
    featured: false,
  },
  {
    date: 'OCT 22',
    year: '2026',
    title: 'Parent-Teacher Conference',
    desc: 'Individual meetings to discuss student progress and set goals for the year.',
    location: 'Classroom Blocks',
    featured: false,
  },
];

export default function UpcomingEvents() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, i) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1, x: 0, duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 88%' },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6" id="events">
      <div className="max-w-[1000px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
              What&apos;s Happening
            </span>
            <h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
              style={{ letterSpacing: '-0.02em' }}
            >
              Upcoming Events
            </h2>
          </div>
          <a
            href="#"
            className="text-white/60 hover:text-[#00f0ff] transition-colors text-sm font-sans flex items-center gap-2 mt-4 md:mt-0 group"
          >
            View All Events
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <div
              key={event.title}
              ref={(el) => { itemsRef.current[i] = el; }}
              className={`group glass rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-6 hover:bg-white/5 transition-all duration-300 cursor-pointer opacity-0 ${
                event.featured ? 'border border-[#00f0ff]/30' : ''
              }`}
            >
              {/* Date */}
              <div className="flex-shrink-0 w-20 text-center">
                <div className="text-2xl font-serif text-[#00f0ff]">{event.date.split(' ')[0]}</div>
                <div className="text-sm text-white/40 font-sans">{event.date.split(' ')[1]}</div>
                <div className="text-xs text-white/30 font-sans">{event.year}</div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-serif text-xl text-white group-hover:text-[#00f0ff] transition-colors mb-1">
                  {event.title}
                </h3>
                <p className="text-sm text-white/50 font-sans">{event.desc}</p>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-white/40 text-sm font-sans flex-shrink-0">
                <MapPin className="w-4 h-4" />
                {event.location}
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/5 group-hover:bg-[#00f0ff]/20 transition-colors">
                <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-[#00f0ff] transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
