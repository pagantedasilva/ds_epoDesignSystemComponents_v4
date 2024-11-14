import { ReactElement } from 'react';

export type DropdownSelectorProps = {
  children: ReactElement<DropdownSelectorOptionProps> | ReactElement<DropdownSelectorOptionProps>[];
  variant?: 'main' | 'secondary';
  insetFocus?: boolean;
  testId?: string;
  onSelect?: (value) => void;
  value?: DropdownSelectorOptionObject[];
  placeholder?: string;
  theme?:string;
} & React.ComponentProps<'div'>;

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
