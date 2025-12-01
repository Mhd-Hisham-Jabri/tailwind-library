import React from 'react';
import { Input as ShadcnInput } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const inputVariants = cva('', {
  variants: {
    variant: {
      default: 'bg-background',
      filled: 'bg-background',
      ghost: 'border-transparent bg-transparent shadow-none',
      file: 'bg-background file:border-0 file:bg-transparent file:text-sm file:font-medium',
    },
    inputSize: {
      sm: 'h-8 text-xs px-2',
      default: '',
      lg: 'h-11 text-base px-4',
    },
    state: {
      default: '',
      error:
        'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20',
      success: 'border-green-500 focus-visible:border-green-500 focus-visible:ring-green-500/20',
      focus: 'border-ring ring-ring ring-[3px] border-input',
      filled: 'bg-muted border-muted-foreground/20',
      disabled: 'disabled:cursor-not-allowed disabled:opacity-50',
    },
  },
  defaultVariants: {
    variant: 'default',
    inputSize: 'default',
    state: 'default',
  },
});

export interface InputProps
  extends Omit<React.ComponentProps<typeof ShadcnInput>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  containerClassName?: string;
  horizontalLayout?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<React.ElementRef<typeof ShadcnInput>, InputProps>(
  (
    {
      className,
      variant,
      inputSize,
      state,
      label,
      description,
      error,
      required,
      containerClassName,
      id,
      horizontalLayout = false,
      leftIcon,
      rightIcon,
      value = '',
      ...props
    },
    ref,
  ) => {
    const inputId = id || React.useId();
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const currentState = error ? 'error' : state;

    return (
      <div className={cn(horizontalLayout ? 'flex gap-2' : 'space-y-2', containerClassName)}>
        {label && (
          <Label
            htmlFor={inputId}
            className={cn('text-foreground', horizontalLayout && 'h-9 shrink-0')}
          >
            {label}
            {required && <span className='text-destructive'>*</span>}
          </Label>
        )}
        <div className={cn('flex flex-col gap-1', horizontalLayout && 'flex-1')}>
          <div className='relative'>
            {leftIcon && (
              <span className='block absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground'>
                {leftIcon}
              </span>
            )}
            <ShadcnInput
              ref={ref}
              id={inputId}
              value={value}
              className={cn(
                'focus-visible:ring-ring focus-visible:ring-[3px] focus-visible:border-input focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-background',
                leftIcon && 'pl-10',
                rightIcon && 'pr-10',
                inputVariants({ variant, inputSize, state: currentState }),
                className,
              )}
              aria-describedby={
                [description && descriptionId, error && errorId].filter(Boolean).join(' ') ||
                undefined
              }
              aria-invalid={!!error}
              {...props}
            />
            {rightIcon && (
              <span className='block absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground'>
                {rightIcon}
              </span>
            )}
          </div>

          {description && !error && (
            <p id={descriptionId} className='text-sm text-muted-foreground'>
              {description}
            </p>
          )}
          {error && (
            <p id={errorId} className='text-sm text-destructive'>
              {error}
            </p>
          )}
        </div>
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
