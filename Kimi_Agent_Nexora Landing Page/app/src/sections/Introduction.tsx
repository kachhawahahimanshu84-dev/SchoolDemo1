import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const col1Ref = useRef<HTMLParagraphElement>(null);
  const col2Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        [col1Ref.current, col2Ref.current],
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-40 px-6" id="academics">
      <div className="max-w-[1200px] mx-auto">
        <h2
          ref={headingRef}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-16 max-w-4xl opacity-0"
          style={{ letterSpacing: '-0.02em' }}
        >
          Where Academic Rigor Meets Creative Fluidity
        </h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <p
            ref={col1Ref}
            className="text-lg text-white/75 leading-relaxed font-sans opacity-0"
          >
            At Stellar Academy, we believe that true education transcends textbooks and examinations.
            Our holistic approach nurtures not just academic excellence, but also creativity, critical
            thinking, and emotional intelligence. Every student is seen as a unique constellation of
            talents waiting to be discovered and developed.
          </p>
          <p
            ref={col2Ref}
            className="text-lg text-white/75 leading-relaxed font-sans opacity-0"
          >
            Our faculty comprises world-class educators who are passionate about inspiring the next
            generation of thinkers, creators, and leaders. With small class sizes and personalized
            attention, we ensure that each student receives the guidance they need to flourish in
            their own unique way. From STEM to the arts, athletics to community service, we provide
            a comprehensive foundation for life-long success.
          </p>
        </div>
      </div>
    </section>
  );
}
