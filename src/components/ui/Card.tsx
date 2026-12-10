import {
  createElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import {
  cardClass,
  type CardAccent,
  type CardAs,
  type CardPadding,
  type CardVariant,
} from '../../lib/ui/card';

interface OwnProps<T extends CardAs = 'div'> {
  as?: T;
  variant?: CardVariant;
  padding?: CardPadding;
  accent?: CardAccent;
  className?: string;
  children?: ReactNode;
}

export type CardProps<T extends CardAs = 'div'> = OwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof OwnProps<T>>;

export function Card<T extends CardAs = 'div'>({
  as,
  variant = 'raised',
  padding = 'md',
  accent,
  className,
  children,
  ...attributes
}: CardProps<T>) {
  const tag: CardAs = as ?? 'div';
  const classes = [
    tag === 'a' ? 'block no-underline' : undefined,
    cardClass({ variant, padding, accent }),
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return createElement(tag, { ...attributes, className: classes }, children);
}
