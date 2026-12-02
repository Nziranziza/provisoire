import type { HTMLAttributes } from 'react';
import { Icon } from './Icon';
import type { IconName } from '../../lib/icons';
import {
  badgeClass,
  badgeIcon,
  type BadgeSize,
  type BadgeTone,
} from '../../lib/ui/badge';

interface OwnProps {
  tone?: BadgeTone;
  size?: BadgeSize;
  icon?: IconName | false;
  className?: string;
}

type Props = OwnProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof OwnProps>;

export function Badge({
  tone = 'neutral',
  size = 'md',
  icon,
  className,
  children,
  ...attributes
}: Props) {
  const resolvedIcon = badgeIcon(tone, icon);
  const classes = [badgeClass({ tone, size }), className]
    .filter(Boolean)
    .join(' ');

  return (
    <span {...attributes} className={classes}>
      {resolvedIcon && <Icon name={resolvedIcon} size="sm" />}
      {children}
    </span>
  );
}
