import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createScrollReveals(root: Element): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => undefined;
  }

  const context = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', root);

    targets.forEach((target, index) => {
      gsap.fromTo(
        target,
        { autoAlpha: 0, y: 28, scale: 0.985 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: (index % 3) * 0.07,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform',
          scrollTrigger: {
            trigger: target,
            start: 'top 88%',
            once: true,
          },
        },
      );
    });
  }, root);

  return () => context.revert();
}

export function useScrollReveal(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    return root ? createScrollReveals(root) : undefined;
  }, [rootRef]);
}