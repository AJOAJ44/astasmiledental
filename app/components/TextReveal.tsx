'use client';

import { useRef, useEffect, createElement } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  type?: 'chars' | 'words' | 'lines';
  stagger?: number;
  duration?: number;
  delay?: number;
  from?: 'start' | 'end' | 'center';
}

export default function TextReveal({
  children,
  as: Tag = 'h1',
  className = '',
  type = 'chars',
  stagger = 0.03,
  duration = 0.5,
  delay = 0,
  from = 'start',
}: TextRevealProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const text = children;
    let wrapped = '';

    if (type === 'chars') {
      wrapped = text
        .split('')
        .map((ch) => `<span class="inline-block char">${ch === ' ' ? '&nbsp;' : ch}</span>`)
        .join('');
    } else if (type === 'words') {
      wrapped = text
        .split(' ')
        .map((word) => `<span class="inline-block word">${word}</span>`)
        .join('&nbsp;');
    } else {
      wrapped = text
        .split('\n')
        .map((line) => `<span class="block line">${line}</span>`)
        .join('');
    }

    el.innerHTML = wrapped;

    const spans = el.querySelectorAll<HTMLElement>(
      type === 'chars' ? '.char' : type === 'words' ? '.word' : '.line'
    );

    if (!spans.length) return;

    const fromY = 60;
    const fromRotateX = from === 'center' ? 30 : from === 'end' ? 30 : -30;

    const rect = el.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight && rect.bottom > 0;

    if (isInView) {
      gsap.from(spans, {
        opacity: 0,
        y: fromY,
        rotateX: fromRotateX,
        duration,
        stagger,
        delay,
        ease: 'power4.out',
      });
    } else {
      gsap.from(spans, {
        opacity: 0,
        y: fromY,
        rotateX: fromRotateX,
        duration,
        stagger,
        delay,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [children, type, stagger, duration, delay, from]);

  const innerTag = Tag === 'p' ? 'span' : 'div';
  return createElement(Tag, { className }, createElement(innerTag, { ref: innerRef }));
}
