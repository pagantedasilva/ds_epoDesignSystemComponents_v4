import React, { forwardRef } from 'react';
import { DropdownMenuListProps } from '../types';
import { ComponentWrapper, HTML_ELEMENTS_MAP } from '../../../Utilities/components/ComponentWrapper';

export const DropdownMenuList = forwardRef<HTMLUListElement, DropdownMenuListProps>(
  ({ children, className, onItemClick }, ref) => {
    const handleClick = (event: React.MouseEvent<HTMLUListElement>) => {
      const target = event.target as HTMLElement;

      if (target.closest('[data-header]')) {
        event.preventDefault();
        return;
      }

      const listItem = target.closest('li[data-index]') as HTMLElement | null;
      const value = listItem?.dataset.item;

      if (value) onItemClick(value);
    };

    return (
      <ComponentWrapper
        $as={HTML_ELEMENTS_MAP.UL}
        ref={ref}
        role="listbox"
        data-testid="epo-fileinput-recent-list"
        className={className}
        onClick={handleClick}
      >
        {children}
      </ComponentWrapper>
    );
  }
);
