import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'dark';
type Size = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-sun text-brand hover:bg-sun-dark',
  secondary: 'border-2 border-brand bg-white text-brand hover:bg-brand-soft',
  dark: 'bg-brand text-white hover:bg-brand-dark',
};

const SIZES: Record<Size, string> = {
  md: 'min-h-11 px-6 py-2.5',
  lg: 'min-h-13 px-8 py-3 text-lg',
};

/** Shared button. Passes every native prop through, including type and disabled. */
export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center rounded-full font-bold transition-colors',
        'disabled:cursor-progress disabled:opacity-60',
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    />
  );
}
