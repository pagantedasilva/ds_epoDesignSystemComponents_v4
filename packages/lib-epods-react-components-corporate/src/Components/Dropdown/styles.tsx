import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { DropdownProps } from './types';
import { StyleObject } from '@epo/epods-react-components';
import { focusRing } from '../../../src/Themes/base/focusRing';
import { ConfigurationOverride } from 'baseui/helpers/overrides';

export const dropdownStyles: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--space-inset-xs)',
  ...paddingSize(
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)'
  ),
  ...borderRadius('inherit'),
};

export const optionTick = {
  width: '24px',
  height: '24px',
  paddingRight: 'var(--epods--space-inset-xxxs)',
};

const optionPaddingMap = (
  padding: 'top' | 'bottom' | 'left' | 'right',
  isGroup = false
): { regular: string; dense: string } =>
  !isGroup
    ? {
        regular: `var(--epods--dropdown-popover-option-regular-size-padding-${padding})`,
        dense: `var(--epods--dropdown-popover-option-dense-size-padding-${padding})`,
      }
    : {
        regular: `var(--epods--dropdown-popover-header-regular-size-padding-${padding})`,
        dense: `var(--epods--dropdown-popover-header-dense-size-padding-${padding})`,
      };

const getMinHeight = (size: 'dense' | 'regular', isSeparator: boolean) => {
  if (isSeparator) {
    return { minHeight: size === 'regular' ? '33px' : '27px' };
  }
  return {
    minHeight: `var(--epods--dropdown-popover-option-${size}-height)`,
  };
};

const getColor = ($selected: boolean) => {
  if ($selected) {
    return { color: 'var(--epods--dropdown-popover-option-color-selected)' };
  }

  return {
    color: 'var(--epods--color-text-primary)',
  };
};

export const getOptionContentStyling = ({
  $selected,
  $isHighlighted,
  $disabled,
  size = 'regular',
  isSeparator = false,
  isGroup = false,
}: Pick<DropdownProps, 'size' | 'type'> & {
  $selected: boolean;
  $isHighlighted: boolean;
  $disabled: boolean;
  isSeparator?: boolean;
  isGroup?: boolean;
}): ConfigurationOverride => ({
  fontSize: 'var(--epods--font-size-c5s)',
  fontWeight:
    $selected || isGroup ? 'var(--epods--text-semibold-font-weight)' : 'var(--epods--text-regular-font-weight)',
  display: 'flex',
  gap: 'var(--epods--space-inset-s)',
  alignItems: 'center',
  fontFamily: 'var(--epods--font-base)',
  ...marginSize(
    '0',
    'var(--epods--dropdown-popover-padding-h)',
    'var(--epods--dropdown-popover-option-separation)',
    'var(--epods--dropdown-popover-padding-h)'
  ),
  ...borderWidth('var(--epods--border-width)'),
  ...borderStyle('solid'),
  ...borderColor('transparent'),
  ...borderRadius('var(--epods--border-radius-sm)'),
  ...getColor($selected),
  ...getMinHeight(size, isSeparator),
  cursor: $disabled ? 'default' : 'pointer',
  ...($isHighlighted && !isSeparator && focusRing),
  ...($selected && { backgroundColor: 'var(--epods--list-item-bg-hover)' }),
  paddingTop: optionPaddingMap('top', isGroup)[size],
  paddingRight: isSeparator ? 'var(--epods--space-inset-s)' : optionPaddingMap('right', isGroup)[size],
  paddingBottom: optionPaddingMap('bottom', isGroup)[size],
  paddingLeft: isSeparator ? 'var(--epods--space-inset-s)' : optionPaddingMap('left', isGroup)[size],
  ':hover': {
    ...(!isGroup && !isSeparator && { backgroundColor: 'var(--epods--list-item-bg-hover, transparent)' }),
  },
});
