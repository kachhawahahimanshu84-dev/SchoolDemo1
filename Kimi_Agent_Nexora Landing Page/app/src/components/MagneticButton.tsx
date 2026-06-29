import { useRef, useCallback, type ReactNode } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  variant = 'primary',
  size = 'md',
  href,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const btn = btnRef.current;
    const content = contentRef.current;
    if (!btn || !content) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.4,
      ease: 'power2.out',
    });
    gsap.to(content, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const btn = btnRef.current;
    const content = contentRef.current;
    if (!btn || !content) return;

    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
    gsap.to(content, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
  }, []);

  const sizeClasses = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-white text-[#0d1117] hover:bg-[#0d1117] hover:text-white border border-white',
    secondary: 'bg-[#00f0ff] text-[#0d1117] hover:bg-[#0d1117] hover:text-[#00f0ff] border border-[#00f0ff]',
    outline: 'bg-transparent text-white hover:bg-white hover:text-[#0d1117] border border-white/30 hover:border-white',
    ghost: 'bg-transparent text-white/70 hover:text-white border border-transparent',
  };

  const baseClasses = `relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-400 cursor-pointer overflow-hidden ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const handleRipple = useCallback((e: React.MouseEvent) => {
    const btn = btnRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      pointer-events: none;
      transform: scale(0);
    `;
    btn.appendChild(ripple);
    gsap.to(ripple, {
      scale: 2,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      onComplete: () => ripple.remove(),
    });
  }, []);

  const props = {
    ref: btnRef as any,
    className: baseClasses,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick: (e: React.MouseEvent) => {
      handleRipple(e);
      onClick?.();
    },
  };

  if (href) {
    return (
      <a {...props} href={href}>
        <span ref={contentRef} className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button {...props}>
      <span ref={contentRef} className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
