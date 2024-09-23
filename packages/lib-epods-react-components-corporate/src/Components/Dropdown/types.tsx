import { DropdownProps as BaseDropdownProps } from '@epo/epods-react-components/src/Components/Dropdown';
import React from 'react';

export type DropdownProps = Omit<
  BaseDropdownProps,
  'preset' | 'positive' | 'disableClearTooltip' | 'clearable' | 'size'
> & {
  preset?: 'select' | 'multi';
  size?: 'regular' | 'dense';
  listType?: 'simple' | 'active' | 'icons' | 'custom';
};
