'use client';

import { useRef, useEffect, createElement, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface InkBleedProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
}

export default function InkBleed({
  children,
  as: Tag = 'h3',
  className = '',
  delay = 0,
}: InkBleedProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight && rect.bottom > 0;
    const effectiveDelay = isInView ? Math.min(delay, 0.2) : delay;

    gsap.to(el, {
      filter: 'blur(0px)',
      opacity: 1,
      scale: 1,
      duration: isInView ? 0.8 : 1.5,
      delay: effectiveDelay,
      ease: 'power2.out',
      ...(isInView
        ? {}
        : {
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }),
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [delay]);

  return createElement(Tag, {
    ref,
    className,
    style: { filter: 'blur(20px)', opacity: 0, transform: 'scale(0.9)' },
  }, children);
}
