import type { IconName } from '../icons';

export type BadgeTone =
  'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'traffic' | 'signs';

export type BadgeSize = 'sm' | 'md';

interface BadgeClassOptions {
  tone?: BadgeTone;
  size?: BadgeSize;
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'min-h-[22px] px-2 gap-1 text-caption',
  md: 'min-h-[26px] px-2.5 gap-1.5 text-body-sm font-medium',
};

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-surface-sunken text-fg-muted',
  brand: 'bg-brand-subtle text-brand',
  success: 'bg-success-subtle text-success',
  warning: 'bg-warning-subtle text-warning',
  danger: 'bg-danger-subtle text-danger',
  traffic: 'bg-cat-traffic-subtle text-cat-traffic',
  signs: 'bg-cat-signs-subtle text-cat-signs',
};

const DEFAULT_TONE_ICON: Partial<Record<BadgeTone, IconName>> = {
  traffic: 'traffic',
  signs: 'signs',
};

/** Build shared Tailwind classes for Astro and React Badge components. */
export function badgeClass({
  tone = 'neutral',
  size = 'md',
}: BadgeClassOptions = {}): string {
  return [
    'inline-flex items-center rounded-sm',
    sizeClasses[size],
    toneClasses[tone],
  ]
    .filter(Boolean)
    .join(' ');
}

/** Resolve the leading icon for a badge, defaulting category tones to their icons. */
export function badgeIcon(
  tone: BadgeTone,
  icon?: IconName | false,
): IconName | undefined {
  if (icon === false) return undefined;
  return icon ?? DEFAULT_TONE_ICON[tone];
}

/** Map a question category ID to its canonical Badge tone. */
export function categoryTone(categoryId: number): BadgeTone {
  if (categoryId === 2) return 'signs';
  if (categoryId === 1) return 'traffic';
  return 'neutral';
}
