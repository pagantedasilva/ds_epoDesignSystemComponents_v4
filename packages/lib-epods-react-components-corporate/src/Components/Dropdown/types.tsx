import { DropdownProps as BaseDropdownProps } from '@epo/epods-react-components/src/Components/Dropdown';

export type DropdownProps = Omit<BaseDropdownProps, 'preset' | 'positive' | 'disableClearTooltip' | 'clearable'> & {
  preset?: 'select' | 'multi';
};
