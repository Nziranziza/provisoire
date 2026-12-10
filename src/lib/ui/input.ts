export type InputSurface = 'raised' | 'sunken';

interface InputWrapperOptions {
  surface?: InputSurface;
  invalid?: boolean;
}

interface InputControlOptions {
  hasLeading?: boolean;
}

const surfaceClasses: Record<InputSurface, string> = {
  raised: 'bg-surface-raised',
  sunken: 'bg-surface-sunken',
};

/** Build shared Tailwind classes for the Input wrapper element. */
export function inputWrapperClass({
  surface = 'raised',
  invalid = false,
}: InputWrapperOptions = {}): string {
  return [
    'relative flex min-h-11 items-stretch overflow-hidden rounded-md border transition-shadow focus-within:ring-focus focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-transparent has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 has-[[aria-invalid=true]]:border-danger',
    surfaceClasses[surface],
    invalid ? 'border-danger' : 'border-border-control',
  ]
    .filter(Boolean)
    .join(' ');
}

/** Build shared Tailwind classes for the inner <input> control element. */
export function inputControlClass({
  hasLeading = false,
}: InputControlOptions = {}): string {
  return [
    'min-w-0 flex-1 border-0 bg-transparent py-2 pr-2 text-body text-fg placeholder:text-fg-subtle outline-none! focus-visible:outline-none!',
    hasLeading ? 'pl-2.5' : 'pl-3.5',
  ].join(' ');
}

/** Build shared Tailwind classes for an Input error message element. */
export function inputErrorClass(): string {
  return 'text-body-sm text-danger';
}
