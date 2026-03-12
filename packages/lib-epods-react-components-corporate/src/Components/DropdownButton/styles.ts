import { IMenuItem } from '@epo/epods-react-components/lib/Components/Floating-ui/types';
import { focusRing } from '../../Themes/base/focusRing';
import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'styletron-react';
import { getOptionContentStyling } from '../Dropdown/styles';
import { DropdownProps } from '../Dropdown/types';

export const itemWrapperStyles = (item?: IMenuItem): StyleObject => ({
  border: 'none',
  ...borderRadius('var(--epods--border-radius-sm)'),

  ':focus': {
    border: 'none',
    ...(!item?.disabled && focusRing),
  },
  ':focus-visible': {
    border: 'none',
    ...(!item?.disabled && focusRing),
  },
});

export const menuItemRootStyles = (size: DropdownProps['size'], item?: IMenuItem) =>
  ({
    ...(getOptionContentStyling({
      $disabled: !!item?.disabled,
      $isHighlighted: false,
      $selected: false,
      size,
      type: 'simple',
    }) as StyleObject),
    ...marginSize('0', '0', '0', '0'),
  }) as StyleObject;

export const ulStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)'
  ),
  ...borderWidth('var(--epods--border-width)'),
  ...(borderStyle('solid') as StyleObject),
  ...borderColor('var(--epods--color-corporate-cool-grey-73)'),
  ...borderRadius('var(--epods--border-radius) !important'),
  gap: 'var(--epods--space-inset-xxs)',
  boxShadow: 'var(--epods--dropdown-popover-box-shadow)',
} as StyleObject;
