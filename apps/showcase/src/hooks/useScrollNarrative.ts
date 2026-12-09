import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

function ensureRegistered() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

/**
 * Attaches GSAP ScrollTrigger narrative animations to sections marked with
 * `data-animate` attributes inside `scopeRef`.
 *
 * Content stays visible (`opacity: 1`) at all times so SSR, fast scroll,
 * reduced motion, and progressive enhancement never hide content at rest.
 */
export function useScrollNarrative(scopeRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    ensureRegistered();

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroes = scope.querySelectorAll<HTMLElement>('[data-animate="hero"]');
      heroes.forEach((hero) => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        const lead = hero.querySelectorAll<HTMLElement>('[data-hero-lead]');
        const support = hero.querySelectorAll<HTMLElement>('[data-hero-support]');
        const visual = hero.querySelectorAll<HTMLElement>('[data-hero-visual]');
        const callouts = hero.querySelectorAll<HTMLElement>('.nds-patterns-infographic__callout');

        if (lead.length) {
          tl.from(lead, { y: 14, duration: 0.45, clearProps: 'transform' });
        }
        if (support.length) {
          tl.from(
            support,
            {
              y: 10,
              duration: 0.38,
              stagger: 0.06,
              clearProps: 'transform',
            },
            lead.length ? '-=0.32' : 0,
          );
        }
        if (visual.length) {
          tl.from(
            visual,
            {
              scale: 0.96,
              y: 12,
              duration: 0.55,
              clearProps: 'transform',
            },
            '-=0.36',
          );
        }
        if (callouts.length) {
          tl.from(
            callouts,
            {
              scale: 0.94,
              y: 8,
              duration: 0.36,
              stagger: { each: 0.055, ease: 'power1.out' },
              clearProps: 'transform',
            },
            '-=0.25',
          );
        }
      });

      const infographics = scope.querySelectorAll<HTMLElement>('[data-animate="infographic"]');
      infographics.forEach((section) => {
        const img = section.querySelector<HTMLElement>('.nds-patterns-infographic__img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -2.5, scale: 0.99 },
            {
              yPercent: 2.5,
              scale: 1.01,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        }

        const pins = section.querySelectorAll<HTMLElement>('.nds-patterns-infographic__callout');
        if (pins.length) {
          gsap.from(pins, {
            scale: 0.93,
            y: 12,
            duration: 0.42,
            ease: 'power3.out',
            immediateRender: false,
            stagger: { each: 0.07, ease: 'power1.out' },
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          });
        }
      });

      const staggers = scope.querySelectorAll<HTMLElement>('[data-animate="stagger"]');
      staggers.forEach((container) => {
        const items = container.querySelectorAll<HTMLElement>('[data-animate-item]');
        const targets = items.length ? items : (Array.from(container.children) as HTMLElement[]);
        if (!targets.length) return;

        gsap.from(targets, {
          y: 18,
          scale: 0.985,
          duration: 0.46,
          ease: 'power3.out',
          immediateRender: false,
          stagger: { each: 0.055, ease: 'power1.out' },
          clearProps: 'transform',
          scrollTrigger: {
            trigger: container,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const reveals = scope.querySelectorAll<HTMLElement>('[data-animate="reveal"]');
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 14,
          duration: 0.48,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, scope);

    return () => {
      mm.revert();
    };
  }, [scopeRef]);
}
