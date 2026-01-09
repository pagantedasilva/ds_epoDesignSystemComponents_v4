import React from 'react';
import { Select } from '../Select';
import type { SelectProps } from '../Select';

/**
 * @deprecated `DropdownProps` are deprecated. Use `SelectProps` instead.
 */
export type DropdownProps = SelectProps;

/**
 * @deprecated `Dropdown` is deprecated. Use `Select` instead.
 */
export const Dropdown = (props: SelectProps) => {
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[Deprecated]: `Dropdown` is deprecated. Use `Select` instead.');
    }
  }, []);

  return <Select {...props} />;
};
