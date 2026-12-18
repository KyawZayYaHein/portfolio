import { useId } from 'react';

interface BrandMarkProps {
  variant?: 'compact' | 'micro';
  tone?: 'adaptive' | 'cosmic';
  className?: string;
}

/**
 * Approved KZYH Variation B (Balanced) Origami KZ Monogram
 * - compact: Variant B Compact Emblem (viewBox 92 48 348 208) for desktop navbar & hero/footer
 * - micro: Variant C Micro Mark (viewBox 120 45 285 215) for mobile & 16px-48px scale
 */
export function BrandMark({
  variant = 'compact',
  tone = 'adaptive',
  className = '',
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `kzyh-grad-${uid}`;
  const glowId = `kzyh-glow-${uid}`;

  const stop1 = tone === 'cosmic' ? '#FFFFFF' : 'var(--mark-stop-1)';
  const stop2 = tone === 'cosmic' ? '#F4ECFF' : 'var(--mark-stop-2)';
  const stop3 = tone === 'cosmic' ? '#D0B3FF' : 'var(--mark-stop-3)';
  const stop4 = tone === 'cosmic' ? '#A879FF' : 'var(--mark-stop-4)';
  const orbitStroke = tone === 'cosmic' ? '#D0B3FF' : 'var(--mark-orbit)';
  const starFill = tone === 'cosmic' ? '#FFFFFF' : 'var(--mark-star)';

  if (variant === 'micro') {
    return (
      <svg
        className={className}
        viewBox="120 45 285 215"
        width="36"
        height="28"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={stop1} />
            <stop offset="35%" stopColor={stop2} />
            <stop offset="70%" stopColor={stop3} />
            <stop offset="100%" stopColor={stop4} />
          </linearGradient>
        </defs>
        <path d="M137 55 L182 55 L182 175 L137 220 Z" fill={`url(#${gradId})`} />
        <path
          d="M138 105 L330 105 L178 245 L260 245 L395 105 L330 105 L138 105 Z"
          fill={`url(#${gradId})`}
        />
        <path d="M205 174 L282 251 L349 251 L252 154 Z" fill={`url(#${gradId})`} />
        <path d="M352 192 L352 251 L390 251 L390 231 Z" fill={`url(#${gradId})`} />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="92 48 348 208"
      width="50"
      height="30"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={stop1} />
          <stop offset="35%" stopColor={stop2} />
          <stop offset="70%" stopColor={stop3} />
          <stop offset="100%" stopColor={stop4} />
        </linearGradient>
        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M137 55 L187 55 L187 175 L137 225 Z" fill={`url(#${gradId})`} />
      <path
        d="M133 105 L330 105 L173.5 245 L260 245 L400 105 L330 105 L133 105 Z"
        fill={`url(#${gradId})`}
      />
      <path d="M199 170.6 L279 250.6 L349 250.6 L249 150.6 Z" fill={`url(#${gradId})`} />
      <path d="M349 190.6 L349 250.6 L389 250.6 L389 230.6 Z" fill={`url(#${gradId})`} />
      <ellipse
        cx="260"
        cy="155"
        rx="172"
        ry="63"
        transform="rotate(-24 260 155)"
        stroke={orbitStroke}
        strokeWidth="10"
        fill="none"
      />
      <g transform="translate(414, 92) scale(1.35) translate(-414, -92)">
        <path
          d="M414 74 L419 87 L432 92 L419 97 L414 110 L409 97 L396 92 L409 87 Z"
          fill={starFill}
          filter={tone === 'cosmic' ? `url(#${glowId})` : undefined}
        />
        <circle cx="414" cy="92" r="3.5" fill={starFill} />
      </g>
    </svg>
  );
}
