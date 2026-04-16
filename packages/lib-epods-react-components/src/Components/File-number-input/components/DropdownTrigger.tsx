import React, { forwardRef } from 'react';
import { DropdownTriggerProps } from '../types';
import { ComponentWrapper, HTML_ELEMENTS_MAP } from '../../../Utilities/components/ComponentWrapper';

export const DropdownTrigger = forwardRef<HTMLDivElement, DropdownTriggerProps>(
  ({ handleKeyDown, handleBlur, className, children, containerRef, ...rest }, ref) => {
    const handleKeydownEvents = (e: React.KeyboardEvent<HTMLDivElement>) => {
      handleKeyDown?.(e);
      rest.onKeyDown?.(e);
    };

    const handleBlurEvents = (e: React.FocusEvent<HTMLDivElement>) => {
      handleBlur?.(e);
      rest.onBlur?.(e);
    };

    return (
      <ComponentWrapper
        {...rest}
        ref={ref}
        $as={HTML_ELEMENTS_MAP.DIV}
        className={className}
        tabIndex={-1}
        onKeyDown={handleKeydownEvents}
        onBlur={handleBlurEvents}
      >
        {children}
      </ComponentWrapper>
    );
  }
);
