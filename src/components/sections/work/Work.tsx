'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { MQ_DESKTOP, MQ_MOBILE, isMotionReduced } from '@/lib/motion';
import { getPublishedProjects, workIntro } from '@/content/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ProjectPanel } from './ProjectPanel';
import styles from './Work.module.css';

const ACCENT_BG: Record<string, string> = {
  cobalt: '#1A1A1A',
  lime: '#1b1c19',
  mist: '#242424',
  brass: '#1f1e1c',
  indigo: '#1d1d20',
  tangerine: '#201d1c',
};

/**
 * E. Selected Work — the light section closes through an expanding open frame,
 * then projects travel horizontally (pinned) with clip-path reveals and inner
 * parallax (signature moment #3). Vertical, swipe-friendly list on mobile.
 */
export function Work() {
  const root = useRef<HTMLElement>(null);
  const items = getPublishedProjects();

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduced = isMotionReduced();
      if (reduced) return;

      /* Light → dark: the open frame expands until the dark takes over */
      const sheet = (side: string) => gsap.quickSetter(q(`[data-sheet="${side}"]`), side === 'top' || side === 'bottom' ? 'y' : 'x', 'px');
      const top = sheet('top');
      const right = sheet('right');
      const bottom = sheet('bottom');
      const left = sheet('left');
      const lines = q('[data-line]') as HTMLElement[];
      const open = gsap.parseEase('power2.in');
      const drawFrame = (progress: number) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const p = open(progress);
        const size = gsap.utils.interpolate(Math.min(vw, vh) * 0.22, Math.max(vw, vh) * 1.6, p);
        const bw = gsap.utils.interpolate(6, 1, p);
        const h = size / 2;
        top(-h);
        bottom(h);
        left(-h);
        right(h);
        const o = -h - bw / 2;
        // x, y, width, height — top and right stay short: the brand frame is open.
        const boxes = [
          [o, o, size * 0.625 + bw / 2, bw],
          [o, o, bw, size + bw],
          [o, h - bw / 2, size + bw, bw],
          [h - bw / 2, h + bw / 2 - (size * 0.482 + bw / 2), bw, size * 0.482 + bw / 2],
        ];
        lines.forEach((line, i) => {
          const [x, y, w, t] = boxes[i];
          line.style.transform = `translate(${x}px, ${y}px) scale(${w / 100}, ${t / 100})`;
        });
      };
      drawFrame(0);
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'top top',
        onUpdate: (self) => drawFrame(self.progress),
        onRefresh: (self) => drawFrame(self.progress),
      });

      /* Giant outlined band drifts with the scroll */
      gsap.fromTo(
        q(`.${styles.band}`),
        { xPercent: -8 },
        {
          xPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: q(`.${styles.head}`)[0], start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );

      const mm = gsap.matchMedia();

      mm.add(MQ_DESKTOP, () => {
        const pin = q(`.${styles.pin}`)[0] as HTMLElement;
        const track = q(`.${styles.track}`)[0] as HTMLElement;
        const panels = q('[data-panel]');
        const fill = q(`.${styles.progressFill}`)[0];
        const counter = q('[data-work-counter]')[0];
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const setFill = gsap.quickSetter(fill, 'scaleX');
        // Panel centres relative to the track's resting place: measured once per
        // layout, so scrolling never has to ask the browser for geometry.
        let centres: number[] = [];
        let shown = 0;
        const measure = () => {
          const shift = Number(gsap.getProperty(track, 'x'));
          centres = panels.slice(0, items.length).map((p) => {
            const r = p.getBoundingClientRect();
            return r.left + r.width / 2 - shift;
          });
        };

        const move = gsap.to(track, {
          x: () => distance(),
          ease: 'none',
          // Follows the track itself, which trails the scroll while it eases in.
          onUpdate(this: gsap.core.Tween) {
            setFill(this.progress());
            // The project whose centre is closest to the viewport centre.
            const mid = window.innerWidth / 2 - Number(gsap.getProperty(track, 'x'));
            let best = 0;
            centres.forEach((c, i) => {
              if (Math.abs(c - mid) < Math.abs(centres[best] - mid)) best = i;
            });
            if (counter && best !== shown) {
              shown = best;
              counter.textContent = String(best + 1).padStart(2, '0');
            }
          },
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: measure,
          },
        });

        panels.forEach((panel, i) => {
          const media = panel.querySelector('[data-media]');
          const inner = panel.querySelector('[data-media-inner]');
          const name = panel.querySelector('[data-name]');
          const accent = (panel as HTMLElement).dataset.accent ?? 'cobalt';
          // RTL travel: panels enter from the left edge and move right.
          const at = { trigger: panel, containerAnimation: move } as const;
          const st = { ...at, scrub: true } as const;

          if (i > 0) {
            // The window opens while the picture settles behind it. The window is
            // scaled and the picture counter-scaled, so the browser only moves
            // finished layers (an animated clip-path would repaint every frame).
            const frame = media as HTMLElement;
            const picture = inner as HTMLElement;
            const reveal = (p: number) => {
              const sx = 0.6 + 0.4 * p;
              const sy = 0.68 + 0.32 * p;
              const zoom = 1.3 - 0.3 * p;
              frame.style.transform = `scale(${sx}, ${sy})`;
              picture.style.transform = `scale(${1 / sx}, ${1 / sy}) translateX(${10 * (1 - p)}%) scale(${zoom})`;
            };
            reveal(0);
            ScrollTrigger.create({
              ...at,
              start: 'right left',
              end: 'center center',
              onUpdate: (self) => reveal(self.progress),
              onRefresh: (self) => reveal(self.progress),
            });
            gsap.fromTo(
              name,
              { xPercent: 30, opacity: 0 },
              { xPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { ...st, start: 'right 25%', end: 'right 70%' } },
            );
          }
          gsap.to(el, {
            backgroundColor: ACCENT_BG[accent] ?? ACCENT_BG.cobalt,
            ease: 'none',
            scrollTrigger: { ...st, start: 'right 35%', end: 'right 75%' },
          });
        });

        // The mobile layout animates the same elements differently.
        return () => gsap.set(q('[data-media], [data-media-inner]'), { clearProps: 'transform' });
      });

      mm.add(MQ_MOBILE, () => {
        q('[data-panel]').forEach((panel) => {
          const media = panel.querySelector('[data-media]');
          gsap.fromTo(
            media,
            { clipPath: 'inset(10% 8% 10% 8% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              ease: 'none',
              scrollTrigger: { trigger: panel, start: 'top 90%', end: 'top 40%', scrub: true },
            },
          );
          const info = panel.querySelectorAll(`.${styles.info} > *`);
          if (!info.length) return;
          gsap.from(info, {
            opacity: 0,
            y: 24,
            stagger: 0.07,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 70%', once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className={`section ${styles.work}`} data-theme="dark" aria-labelledby="work-title">
      <div className={styles.frameFx} aria-hidden="true">
        {['top', 'right', 'bottom', 'left'].map((side) => (
          <i key={side} data-sheet={side} />
        ))}
        {['top', 'left', 'bottom', 'right'].map((side) => (
          <i key={side} data-line={side} />
        ))}
      </div>

      <div className={styles.head}>
        <p className={styles.band} aria-hidden="true">
          תיק עבודות — תיק עבודות — תיק עבודות —
        </p>
        <div className="container">
          <SectionHeading
            id="work-title"
           
            kicker={workIntro.kicker}
            titleLines={[workIntro.title]}
            reveal="skew"
            size="xl"
            mark
          />
        </div>
      </div>

      <div className={styles.pin}>
        <div className={styles.track}>
          {items.map((p) => (
            <ProjectPanel key={p.slug} project={p} />
          ))}

          <aside className={`${styles.panel} ${styles.nextPanel}`} data-panel data-accent="cobalt" aria-labelledby="work-next">
            <div className={styles.nextInner} data-media>
              <div data-media-inner className={styles.nextFrame} aria-hidden="true">
                <span className={styles.nextSquare} />
              </div>
              <p className="kicker">
                <span className="mark" aria-hidden="true" />
                <span>{workIntro.next.kicker}</span>
              </p>
              <h3 id="work-next" className={styles.nextTitle} data-name>
                {workIntro.next.title}
              </h3>
              <p className={styles.nextBody}>{workIntro.next.body}</p>
              <Button href="#contact" size="lg" magnetic>
                {workIntro.next.button}
              </Button>
            </div>
          </aside>
        </div>

        <div className={styles.progress} aria-hidden="true">
          <span className={`${styles.counter} en`}>
            <span data-work-counter>01</span> / {String(items.length).padStart(2, '0')}
          </span>
          <span className={styles.progressTrack}>
            <span className={styles.progressFill} />
          </span>
          <span className={styles.hint}>{workIntro.dragHint}</span>
        </div>
      </div>
    </section>
  );
}
