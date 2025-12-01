import React from 'react';
import {
  Select as ShadcnSelect,
  SelectContent as ShadcnSelectContent,
  SelectItem as ShadcnSelectItem,
  SelectTrigger as ShadcnSelectTrigger,
  SelectValue as ShadcnSelectValue,
  SelectGroup as ShadcnSelectGroup,
  SelectLabel as ShadcnSelectLabel,
  SelectSeparator as ShadcnSelectSeparator,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export type SelectProps = React.ComponentPropsWithoutRef<typeof ShadcnSelect>;
export const Select = ({ ...props }: SelectProps) => {
  return <ShadcnSelect {...props} />;
};

Select.displayName = 'Select';

export default Select;

export type SelectTriggerProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectTrigger>;

export const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectTrigger>,
  SelectTriggerProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectTrigger className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectTrigger>
  );
});

SelectTrigger.displayName = 'SelectTrigger';

export type SelectContentProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectContent>;

export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectContent>,
  SelectContentProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectContent className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectContent>
  );
});

SelectContent.displayName = 'SelectContent';

export type SelectItemProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectItem>;

export const SelectItem = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectItem>,
  SelectItemProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectItem className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectItem>
  );
});

SelectItem.displayName = 'SelectItem';

export type SelectLabelProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectLabel>;

export const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectLabel>,
  SelectLabelProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectLabel className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectLabel>
  );
});

SelectLabel.displayName = 'SelectLabel';

export type SelectSeparatorProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectSeparator>;
export const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectSeparator>,
  SelectSeparatorProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectSeparator className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectSeparator>
  );
});

SelectSeparator.displayName = 'SelectSeparator';

export type SelectGroupProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectGroup>;
export const SelectGroup = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectGroup>,
  SelectGroupProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectGroup className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectGroup>
  );
});

SelectGroup.displayName = 'SelectGroup';

export type SelectValueProps = React.ComponentPropsWithoutRef<typeof ShadcnSelectValue>;
export const SelectValue = React.forwardRef<
  React.ComponentRef<typeof ShadcnSelectValue>,
  SelectValueProps
>(({ className, children, ...props }, ref) => {
  return (
    <ShadcnSelectValue className={cn(className)} ref={ref} {...props}>
      {children}
    </ShadcnSelectValue>
  );
});

SelectValue.displayName = 'SelectValue';
