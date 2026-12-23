/**
 * Single GSAP entry point — plugins are registered exactly once, on the client.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: 'power3.out', duration: 0.9 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * Runs `tick` on every GSAP frame, but only while `el` is on screen — a loop
 * nobody can see still costs scroll smoothness everywhere else on the page.
 */
export function tickWhileVisible(el: Element, tick: (time: number, delta: number) => void): () => void {
  let on = false;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === on) return;
    on = e.isIntersecting;
    if (on) gsap.ticker.add(tick);
    else gsap.ticker.remove(tick);
  });
  io.observe(el);
  return () => {
    io.disconnect();
    gsap.ticker.remove(tick);
  };
}

export { gsap, ScrollTrigger, useGSAP };
