import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: '/images/gallery-1.jpg', caption: 'Interactive Learning Lab' },
  { src: '/images/gallery-2.jpg', caption: 'Aerial Campus View' },
  { src: '/images/gallery-3.jpg', caption: 'Graduation Celebration' },
  { src: '/images/gallery-4.jpg', caption: 'Music Recording Studio' },
  { src: '/images/gallery-5.jpg', caption: 'Outdoor Collaboration Space' },
  { src: '/images/gallery-6.jpg', caption: 'School Dining Hall' },
];

export default function PhotoGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        const items = gridRef.current.children;
        gsap.fromTo(
          items,
          { opacity: 0, scale: 0.9, y: 40 },
          {
            opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const nextImage = () => setLightbox((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));
  const prevImage = () => setLightbox((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
            Memories
          </span>
          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Campus Gallery
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={img.caption}
              onClick={() => openLightbox(i)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer aspect-[16/10] ${
                i === 0 || i === 3 ? 'md:col-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0d1117]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-sans translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[70] bg-[#0d1117]/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>

          <button
            className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].caption}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <p className="absolute bottom-6 text-white/60 text-sm font-sans">
            {galleryImages[lightbox].caption}
          </p>
        </div>
      )}
    </section>
  );
}
