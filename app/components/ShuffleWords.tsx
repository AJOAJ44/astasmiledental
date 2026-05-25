'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

interface ShuffleWordsProps {
  text: string;
  delay?: number;
  className?: string;
}

export default function ShuffleWords({ text, delay = 3, className = '' }: ShuffleWordsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const timer = setTimeout(() => {
      const split = SplitText.create(el, { type: 'words' });

      gsap.from(split.words, {
        x: () => gsap.utils.random(-100, 100),
        y: () => gsap.utils.random(-50, 50),
        opacity: 0,
        rotation: () => gsap.utils.random(-15, 15),
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay, text]);

  return (
    <div ref={containerRef} className={className}>
      {text}
    </div>
  );
}
