import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationType = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleReveal' | 'blurReveal' | 'stagger';

interface ScrollAnimationOptions {
  type?: AnimationType;
  duration?: number;
  delay?: number;
  stagger?: number;
  y?: number;
  x?: number;
  scale?: number;
  start?: string;
  childSelector?: string;
}

export function useScrollAnimation<T extends HTMLElement>(options: ScrollAnimationOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      type = 'fadeUp',
      duration = 0.8,
      delay = 0,
      stagger = 0.1,
      y = 40,
      x = 40,
      scale = 0.9,
      start = 'top 85%',
      childSelector,
    } = options;

    const targets = childSelector ? el.querySelectorAll(childSelector) : el;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
    };

    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    };

    switch (type) {
      case 'fadeUp':
        fromVars.y = y;
        toVars.y = 0;
        break;
      case 'fadeLeft':
        fromVars.x = -x;
        toVars.x = 0;
        break;
      case 'fadeRight':
        fromVars.x = x;
        toVars.x = 0;
        break;
      case 'scaleReveal':
        fromVars.scale = scale;
        toVars.scale = 1;
        break;
      case 'blurReveal':
        fromVars.filter = 'blur(10px)';
        toVars.filter = 'blur(0px)';
        break;
      case 'stagger':
        fromVars.y = y;
        toVars.y = 0;
        toVars.stagger = stagger;
        break;
    }

    if (childSelector && targets instanceof NodeList) {
      gsap.set(targets, fromVars);
      gsap.to(targets, toVars);
    } else {
      gsap.fromTo(targets, fromVars, toVars);
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, []);

  return ref;
}
