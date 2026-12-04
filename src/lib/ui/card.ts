export type CardVariant = 'raised' | 'flat' | 'sunken' | 'interactive';
export type CardPadding = 'none' | 'md' | 'lg';
export type CardAccent = 'traffic' | 'signs' | 'brand';
export type CardAs = 'div' | 'article' | 'section' | 'a' | 'li';

interface CardClassOptions {
  variant?: CardVariant;
  padding?: CardPadding;
  accent?: CardAccent;
}

const variantClasses: Record<CardVariant, string> = {
  raised: 'bg-surface-raised border border-border-subtle shadow-sm',
  flat: 'bg-surface-raised border border-border-subtle',
  sunken: 'bg-surface-sunken',
  interactive:
    'bg-surface-raised border border-border-subtle shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-border-strong hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
};

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-8',
};

const accentClasses: Record<CardAccent, string> = {
  traffic: 'inset-shadow-[4px_0_0_var(--color-cat-traffic)]',
  signs: 'inset-shadow-[4px_0_0_var(--color-cat-signs)]',
  brand: 'inset-shadow-[4px_0_0_var(--color-brand)]',
};

/** Build shared Tailwind classes for Astro and React Card components. */
export function cardClass({
  variant = 'raised',
  padding = 'md',
  accent,
}: CardClassOptions = {}): string {
  return [
    'rounded-lg',
    variantClasses[variant],
    paddingClasses[padding],
    accent ? accentClasses[accent] : undefined,
  ]
    .filter(Boolean)
    .join(' ');
}
