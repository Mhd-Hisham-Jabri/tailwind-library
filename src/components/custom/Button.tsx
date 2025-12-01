import React from 'react';
import { Button as ShadcnButton } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader } from 'lucide-react';

const buttonVariants = cva('', {
  variants: {
    variant: {
      default: '',
      destructive: '',
      outline: '',
      secondary: '',
      ghost: '',
      link: '',
      text: '',
    },
    size: {
      default: 'has-[>svg]:px-4',
      sm: 'has-[>svg]:px-3',
      lg: 'px-8 has-[>svg]:px-8',
      zero: 'p-0 m-0',
      icon: '',
    },
    fullWidth: {
      true: 'w-full',
      false: '',
    },
    loading: {
      true: 'cursor-wait opacity-50',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
    fullWidth: false,
    loading: false,
  },
});

export interface ButtonProps
  extends Omit<React.ComponentProps<typeof ShadcnButton>, 'size' | 'variant'>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<React.ElementRef<typeof ShadcnButton>, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      loading,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    // Map your custom variants to shadcn variants
    const shadcnVariant = variant === 'text' ? 'ghost' : variant;
    const shadcnSize = size === 'zero' ? 'default' : size;

    return (
      <ShadcnButton
        className={cn(
          'cursor-pointer shadow-none',
          buttonVariants({ variant, size, fullWidth, loading, className }),
        )}
        variant={shadcnVariant as any}
        size={shadcnSize as any}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading && <Loader className='animate-spin' />}
        {!loading && leftIcon && <span>{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span>{rightIcon}</span>}
      </ShadcnButton>
    );
  },
);

Button.displayName = 'Button';

export default Button;