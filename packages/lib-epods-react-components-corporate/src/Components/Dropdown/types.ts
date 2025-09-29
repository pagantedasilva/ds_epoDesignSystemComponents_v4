import { DropdownProps as BaseDropdownProps } from '@epo/epods-react-components/lib/Components/Dropdown';

export type DropdownProps = Omit<
  BaseDropdownProps,
  'preset' | 'positive' | 'disableClearTooltip' | 'clearable' | 'size' | 'type' | 'textMultiSummary'
> & {
  /**
   * Determines the spacing of the dropdown items
   * @default 'regular'
   */
  size: 'regular' | 'dense';
  /**
   * Defines the visual style and interaction model of the dropdown
   * @default 'simple'
   */
  type: 'simple' | 'selectable' | 'icon';
};
