import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Animates a hero sequence using compositor-only transforms/opacity.
 * Automatically respects prefers-reduced-motion.
 */
export function animateHeroEntrance(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const items = container.querySelectorAll('[data-hero-animate]');
    if (!items.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      },
    );
  }, container);

  return () => ctx.revert();
}

/**
 * Attaches clean ScrollTrigger section reveals inside a container.
 * Uses gsap.context for clean teardown without duplicate triggers.
 */
export function animateScrollSections(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const sections = container.querySelectorAll<HTMLElement>('[data-reveal]');
    sections.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        },
      );
    });
  }, container);

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };
