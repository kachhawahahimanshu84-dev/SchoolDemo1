import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'What grades does Stellar Academy offer?',
    answer: 'Stellar Academy serves students from Kindergarten through Grade 12. We also offer a comprehensive Early Learning Program for children ages 3-5, providing a seamless educational journey from preschool to graduation.',
  },
  {
    question: 'What is the admission process?',
    answer: 'Our admission process begins with an online application, followed by a family interview, student assessment, and review of previous academic records. We look for curious, motivated students who will contribute positively to our community. The entire process typically takes 4-6 weeks.',
  },
  {
    question: 'Do you offer scholarships or financial aid?',
    answer: 'Yes, we are committed to making our education accessible. We offer merit-based scholarships covering up to 75% of tuition, as well as need-based financial aid. Approximately 30% of our students receive some form of financial assistance.',
  },
  {
    question: 'What extracurricular activities are available?',
    answer: 'We offer over 50 extracurricular activities including robotics, debate, Model UN, performing arts, visual arts, and 15 competitive sports. Our programs are designed to help students explore their passions and develop leadership skills.',
  },
  {
    question: 'What curriculum do you follow?',
    answer: 'Stellar Academy follows an enriched international curriculum that integrates the best practices from IB, AP, and national standards. Our graduates are prepared for universities worldwide, with many gaining admission to Ivy League and other top-tier institutions.',
  },
  {
    question: 'Is transportation provided?',
    answer: 'Yes, we provide safe and comfortable bus transportation covering most metropolitan areas. Our fleet includes GPS-tracked vehicles with trained attendants. Door-to-door service is available for an additional fee.',
  },
  {
    question: 'What is your student-to-teacher ratio?',
    answer: 'We maintain a 12:1 student-to-teacher ratio, ensuring personalized attention for every student. Our average class size is 18 students, with some specialized programs having even smaller groups.',
  },
  {
    question: 'Do you provide meals on campus?',
    answer: 'Yes, our dining program offers nutritious, chef-prepared meals with options for various dietary needs including vegetarian, vegan, halal, and allergen-free choices. All meals are prepared fresh daily using locally sourced ingredients when possible.',
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
            Got Questions?
          </span>
          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Frequently Asked
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.question}
                className="faq-item glass rounded-2xl overflow-hidden opacity-0"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                >
                  <span className={`font-sans font-medium pr-4 transition-colors ${
                    isOpen ? 'text-[#00f0ff]' : 'text-white group-hover:text-white/80'
                  }`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    isOpen ? 'bg-[#00f0ff]/20' : 'bg-white/5'
                  }`}>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#00f0ff]" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/60" />
                    )}
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-400 ${
                    isOpen ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-6 text-white/60 font-sans leading-relaxed text-sm">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
