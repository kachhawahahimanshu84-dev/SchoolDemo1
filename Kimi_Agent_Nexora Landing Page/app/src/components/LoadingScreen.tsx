import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to({ val: 0 }, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: function () {
        setProgress(Math.round(this.targets()[0].val));
      },
    });

    tl.to(progressRef.current, {
      scaleX: 1,
      duration: 2.5,
      ease: 'power2.inOut',
    }, 0);

    tl.to(textRef.current, {
      opacity: 0,
      y: -30,
      duration: 0.5,
      ease: 'power2.in',
    });

    tl.to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power3.inOut',
      onComplete,
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#0d1117] flex flex-col items-center justify-center"
    >
      <div ref={textRef} className="text-center">
        <h1
          className="font-serif text-4xl md:text-6xl text-white mb-4 tracking-tight"
          style={{ letterSpacing: '-0.03em' }}
        >
          Stellar Academy
        </h1>
        <p className="text-white/40 text-sm font-sans tracking-widest uppercase mb-12">
          Preparing Tomorrow&apos;s Leaders
        </p>
      </div>

      <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full bg-[#00f0ff] origin-left"
          style={{ transform: `scaleX(${progress / 100})`, boxShadow: '0 0 10px #00f0ff' }}
        />
      </div>

      <p className="text-white/30 text-xs mt-4 font-mono">{progress}%</p>
    </div>
  );
}
