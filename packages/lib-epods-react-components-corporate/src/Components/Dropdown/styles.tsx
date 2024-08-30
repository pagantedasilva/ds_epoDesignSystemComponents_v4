import {
  paddingSize,
  borderWidth,
  borderColor,
  borderStyle,
  borderRadius,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { background } from '@storybook/theming';

export const rootFocusRing = (error, $isFocused) => {
  return {
    borderRadius: 'var(--epods--border-radius)',
    ...($isFocused &&
      !error && {
        borderBottomColor: 'var(--epods--color-corporate-focus-inverted) !important',
        borderTopColor: 'var(--epods--color-corporate-focus-inverted) !important',
        borderLeftColor: 'var(--epods--color-corporate-focus-inverted) !important',
        borderRightColor: 'var(--epods--color-corporate-focus-inverted) !important',
        boxShadow:
          '0 0 0px 2px var(--epods--color-corporate-focus-inverted), 0 0 0px 5px var(--epods--color-corporate-focus) !important',
      }),
    ...(error && {
      boxShadow: '0 0 0px 1px var(--epods--color-signal-error-border) !important',
    }),
  };
};

export const dropdownStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--dropdown-popover-option-separation)',
};

export const optionWrapper = (props) => {
  return {
    display: 'flex',
    gap: 'var(--epods--space-inset-xxxs)',
    alignItems: 'center',
    ...paddingSize(
      'var(--epods--dropdown-popover-option-padding-top)',
      'var(--epods--dropdown-popover-option-padding-right)',
      'var(--epods--dropdown-popover-option-padding-bottom)',
      'var(--epods--dropdown-popover-option-padding-left)'
    ),
    fontFamily: props.$selected ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
    ...(props.$selected && {
      color: 'var(--epods--dropdown-popover-option-color-selected)',
    }),
    ...borderWidth('var(--epods--border-width)'),
    ...borderStyle('solid'),
    ...borderColor(props.$isHighlighted ? 'var(--epods--dropdown-popover-option-active-border-color)' : 'transparent'),
    ...borderRadius('var(--epods--border-radius-sm)'),
    ...(props.$isHighlighted && { backgroundColor: '#E5EFFA' }),
  };
};

export const optionTick = {
  display: 'var(--epods--dropdown-popover-option-tick-display)',
  width: '24px',
  height: '24px',
};
export const optionText = { display: 'flex' };
