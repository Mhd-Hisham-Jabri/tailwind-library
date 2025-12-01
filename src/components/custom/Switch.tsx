import React from 'react';
import { Switch as ShadcnSwitch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export interface SwitchProps extends React.ComponentProps<typeof ShadcnSwitch> {
  label?: string;
  description?: string;
  containerClassName?: string;
  horizontalLayout?: boolean;
}

export const Switch = React.forwardRef<React.ElementRef<typeof ShadcnSwitch>, SwitchProps>(
  (
    { className, label, description, containerClassName, horizontalLayout = true, id, ...props },
    ref,
  ) => {
    const switchId = id || React.useId();

    return (
      <div
        className={cn(
          horizontalLayout ? 'flex items-center justify-between' : 'space-y-2',
          containerClassName,
        )}
      >
        {label && (
          <Label htmlFor={switchId} className={cn('text-foreground', horizontalLayout && 'flex-1')}>
            {label}
          </Label>
        )}
        <ShadcnSwitch ref={ref} id={switchId} className={className} {...props} />
        {description && <p className='text-sm text-muted-foreground'>{description}</p>}
      </div>
    );
  },
);

Switch.displayName = 'Switch';

export default Switch;
