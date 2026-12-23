import { SYMBOL } from '@/components/brand/logo-data';
import styles from './HeroSymbol.module.css';

const FRAME_DEPTH = 9; // extrusion slices for the metal frame
const ARROW_DEPTH = 5;
/** A 12×12 grid on a 96-unit plate. */
const GRID_PLATE = Array.from({ length: 12 }, (_, i) => `M0 ${i * 8}H96M${i * 8} 0V96`).join('');

/**
 * Abstract 3D BEYOND symbol built from real CSS 3D layers (no WebGL):
 * matte glass plate · grid plate · extruded metal frame · floating arrow ·
 * Signal Lime square with its own light. The parent rotates `.rig`.
 */
export function HeroSymbol() {
  const s = SYMBOL;
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.entrance} data-hero-rig-entrance>
        <div className={styles.rig} data-hero-rig>
          <div className={styles.flare} />
          <svg viewBox="0 0 100 100" className={styles.ghost}>
            <path d="M62 0H0V100H100V38" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg viewBox="0 0 96 96" className={styles.gridPlate}>
            <defs>
              <radialGradient id="hero-grid" gradientUnits="userSpaceOnUse" cx="48" cy="48" r="48">
                <stop offset="0.55" stopColor="#F5F6F8" stopOpacity="0.07" />
                <stop offset="1" stopColor="#F5F6F8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path d={GRID_PLATE} stroke="url(#hero-grid)" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={styles.glass}>
            <span className={styles.glassSheen} />
          </div>

          {Array.from({ length: FRAME_DEPTH }, (_, i) => {
            const front = i === FRAME_DEPTH - 1;
            return (
              <svg
                key={`f${i}`}
                viewBox="0 0 72 72"
                className={styles.slice}
                style={{ '--z': `${(i - FRAME_DEPTH + 1) * 2.2}px` } as React.CSSProperties}
              >
                {front && (
                  <defs>
                    <linearGradient id="hero-metal" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#F5F6F8" />
                      <stop offset="0.38" stopColor="#9C9C9F" />
                      <stop offset="0.62" stopColor="#DCDCDE" />
                      <stop offset="1" stopColor="#6C6C6F" />
                    </linearGradient>
                  </defs>
                )}
                <path
                  d={s.frame}
                  fill="none"
                  strokeWidth={s.stroke}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  stroke={front ? 'url(#hero-metal)' : i > FRAME_DEPTH - 4 ? '#5e5e61' : '#2c2c2e'}
                />
              </svg>
            );
          })}

          {Array.from({ length: ARROW_DEPTH }, (_, i) => {
            const front = i === ARROW_DEPTH - 1;
            return (
              <svg
                key={`a${i}`}
                viewBox="0 0 72 72"
                className={styles.slice}
                style={{ '--z': `${46 + i * 2.2}px` } as React.CSSProperties}
              >
                <g fill="none" strokeWidth={s.stroke} strokeLinejoin="miter">
                  <path d={s.shaft} strokeLinecap="butt" stroke={front ? 'var(--c-lime)' : '#4f6420'} />
                  <path d={s.head} strokeLinecap="square" stroke={front ? '#F5F6F8' : '#3a3a3c'} />
                </g>
              </svg>
            );
          })}

          <svg viewBox="0 0 72 72" className={`${styles.slice} ${styles.echo}`} style={{ '--z': '8px' } as React.CSSProperties}>
            <path d={s.echo} fill="none" stroke="var(--c-lime)" strokeWidth={s.echoStroke} strokeLinejoin="miter" />
          </svg>

          <span
            className={styles.lime}
            style={
              {
                '--x': `${(s.lime.x / 72) * 100}%`,
                '--y': `${(s.lime.y / 72) * 100}%`,
                '--s': `${(s.lime.size / 72) * 100}%`,
              } as React.CSSProperties
            }
          />
        </div>
      </div>
    </div>
  );
}
