import Image from 'next/image';
import type { ProjectAccent, ProjectMedia } from '@/content/projects';
import { isEmbed } from '@/content/projects';
import { LiveFrame } from '@/components/case/LiveFrame';
import previews from '@/content/previews.json';
import styles from './Devices.module.css';

/* ------------------------------------------------------------------ */
/* Abstract placeholder screens — clearly generic compositions in the  */
/* brand language, shown only until real project media is added.       */
/* ------------------------------------------------------------------ */

export function AbstractScreen({ kind, accent }: { kind: 'desktop' | 'mobile' | 'cover'; accent: ProjectAccent }) {
  return (
    <div className={styles.abstract} data-kind={kind} data-accent={accent} aria-hidden="true">
      <div className={styles.aNav}>
        <i className={styles.aLogo} />
        <span className={styles.aLinks}>
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className={styles.aHero}>
        <div className={styles.aType}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.aVisual}>
          <span className={styles.aFrame} />
          <span className={styles.aSquare} />
        </div>
      </div>
      <div className={styles.aCards}>
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

type Preview = { id: string; v: string; widths: number[] };

/** The pre-rendered still of an embedded prototype (scripts/build-previews.mjs). */
const previewOf = (embed: string, kind: 'desktop' | 'mobile') =>
  (previews as Record<string, Preview | undefined>)[`${kind}:${embed}`];

function Screen({ image, kind, accent, sizes }: { image?: ProjectMedia; kind: 'desktop' | 'mobile' | 'cover'; accent: ProjectAccent; sizes: string }) {
  if (isEmbed(image)) {
    const frame = kind === 'mobile' ? 'mobile' : 'desktop';
    const preview = previewOf(image.embed, frame);
    if (preview) {
      const url = (w: number) => `/work/previews/${preview.id}-${w}.webp?v=${preview.v}`;
      return (
        // eslint-disable-next-line @next/next/no-img-element -- already sized, compressed and versioned at build time
        <img
          src={url(preview.widths[1])}
          srcSet={preview.widths.map((w) => `${url(w)} ${w}w`).join(', ')}
          sizes={sizes}
          width={frame === 'mobile' ? 390 : 1440}
          height={frame === 'mobile' ? 844 : 900}
          alt={image.title}
          loading="lazy"
          decoding="async"
          className={styles.still}
        />
      );
    }
    // A new prototype without a preview yet: run it live.
    return <LiveFrame bare src={image.embed} kind={frame} title={image.title} className={styles.live} />;
  }
  if (image) {
    return <Image src={image.src} alt={image.alt} fill sizes={sizes} className={styles.img} />;
  }
  return <AbstractScreen kind={kind} accent={accent} />;
}

export function DesktopFrame({ image, accent, className }: { image?: ProjectMedia; accent: ProjectAccent; className?: string }) {
  return (
    <div className={[styles.desktop, className].filter(Boolean).join(' ')}>
      <div className={styles.desktopBar} aria-hidden="true">
        <i />
        <i />
        <i />
        <span />
      </div>
      <div className={styles.desktopScreen}>
        <Screen image={image} kind="desktop" accent={accent} sizes="(min-width: 1024px) 60vw, 90vw" />
      </div>
    </div>
  );
}

export function PhoneFrame({ image, accent, className }: { image?: ProjectMedia; accent: ProjectAccent; className?: string }) {
  return (
    <div className={[styles.phone, className].filter(Boolean).join(' ')}>
      <div className={styles.phoneScreen}>
        <Screen image={image} kind="mobile" accent={accent} sizes="(min-width: 1024px) 20vw, 45vw" />
      </div>
    </div>
  );
}

export function CoverFrame({ image, accent, className }: { image?: ProjectMedia; accent: ProjectAccent; className?: string }) {
  return (
    <div className={[styles.cover, className].filter(Boolean).join(' ')}>
      <Screen image={image} kind="cover" accent={accent} sizes="(min-width: 1024px) 45vw, 90vw" />
    </div>
  );
}
