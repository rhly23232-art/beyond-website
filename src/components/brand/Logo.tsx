import { LOCKUP, LOGOTYPE, SYMBOL } from './logo-data';
import styles from './Logo.module.css';

type Props = {
  className?: string;
  title?: string;
  mono?: boolean;
};

/** Horizontal lockup — symbol + outlined BEYOND logotype (Space Mono Bold, tracked wide). */
export function Logo({ className, title = 'BEYOND', mono }: Props) {
  const lime = mono ? 'currentColor' : 'var(--c-lime)';
  return (
    <svg
      viewBox={`0 0 ${LOCKUP.width} ${LOCKUP.height}`}
      className={[styles.logo, className].filter(Boolean).join(' ')}
      role="img"
      aria-label={title}
      focusable="false"
    >
      <g className={styles.symbol}>
        <g className={styles.lime}>
          <path d={SYMBOL.echo} fill="none" stroke={lime} strokeWidth={SYMBOL.echoStroke} strokeLinejoin="miter" />
          <rect x={SYMBOL.lime.x} y={SYMBOL.lime.y} width={SYMBOL.lime.size} height={SYMBOL.lime.size} fill={lime} />
        </g>
        <g className={styles.arrow} fill="none" strokeWidth={SYMBOL.stroke} strokeLinejoin="miter">
          <path d={SYMBOL.shaft} stroke={lime} strokeLinecap="butt" />
          <path d={SYMBOL.head} stroke="currentColor" strokeLinecap="square" />
        </g>
        <path
          d={SYMBOL.frame}
          fill="none"
          stroke="currentColor"
          strokeWidth={SYMBOL.stroke}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </g>
      <g fill="currentColor" transform={`translate(${LOCKUP.textX} ${LOCKUP.textY})`}>
        {LOGOTYPE.glyphs.map((g, i) => (
          <path key={i} d={g.d} />
        ))}
      </g>
    </svg>
  );
}
