import { DropdownButtonProps as BaseDropdownButtonProps } from '@epo/epods-react-components/lib/Components/Dropdown-button';

export type DropdownButtonProps = Omit<
  BaseDropdownButtonProps,
  | 'asTitle'
  | 'phantom'
  | 'iconBefore'
  | 'iconAfter'
  | 'warning'
  | 'size'
  | 'clearTooltipPlacement'
  | 'onClearClick'
  | 'onlyIcon'
>;
