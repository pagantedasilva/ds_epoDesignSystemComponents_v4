import { ReactElement } from 'react';

import { PLACEMENT } from 'baseui/popover';
import { SelectProps } from 'baseui/select';
import { StyleObject } from 'src/Themes';

export type DropdownSelectorProps = {
  children: ReactElement<DropdownSelectorOptionProps> | ReactElement<DropdownSelectorOptionProps>[];
  variant?: 'main' | 'secondary';
  insetFocus?: boolean;
  testId?: string;
  onSelect?: (value) => void;
  value?: DropdownSelectorOptionObject[];
  placeholder?: string;
  listPlacement?: (typeof PLACEMENT)[keyof typeof PLACEMENT];
  customContainerStyles?: StyleObject;
  /**
   * If true, applies the standard Dropdown component style.
   */
  isCommon?: boolean;
} & React.ComponentProps<'div'> &
  Pick<SelectProps, 'overrides' | 'getOptionLabel'>;

export type DropdownSelectorOptionProps = {
  children: React.ReactNode;
  value?: string;
  closedDisplayValue?: string;
  key?: string;
  selected?: boolean;
} & React.ComponentProps<'div'>;

export type OptionValueProps = {
  closedDisplayValue: string;
} & React.ComponentProps<'div'>;

export type DropdownSelectorOptionObject = {
  label: string;
  id: string;
  closedDisplayValue?: string;
  selected?: boolean;
};
