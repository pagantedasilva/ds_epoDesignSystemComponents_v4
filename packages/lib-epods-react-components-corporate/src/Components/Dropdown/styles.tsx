import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';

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

export const optionTopPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-top)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-top)',
};

export const iconsListOptionTopPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-top)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-top)',
};

export const optionRightPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-right)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-right)',
};

export const iconsListOptionRightPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-top)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-top)',
};

export const optionBottomPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-bottom)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-bottom)',
};

export const iconsListOptionBottomPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-top)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-top)',
};

export const optionLeftPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-left)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-left)',
};

export const iconsListOptionLeftPadding = {
  regular: 'var(--epods--dropdown-popover-option-regular-size-padding-top)',
  dense: 'var(--epods--dropdown-popover-option-dense-size-padding-top)',
};

export const optionTick = {
  width: '24px',
  height: '24px',
  paddingRight: 'var(--epods--space-inset-xxs)',
};
export const optionText = { display: 'flex' };

export const getOptionContentStyling = ({ $selected, $isHighlighted, $disabled, listType, size }) => ({
  fontSize: 'var(--epods--font-size-c5s)',
  ...marginSize('0', '0', '0', '0'),
  fontWeight: 400,
  display: 'flex',
  gap: 'var(--epods--space-inset-xxxs)',
  alignItems: 'center',
  fontFamily: $selected ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
  ...($selected && {
    color: 'var(--epods--dropdown-popover-option-color-selected)',
  }),
  ...borderWidth('var(--epods--border-width)'),
  ...borderStyle('solid'),
  ...borderColor($isHighlighted ? 'var(--epods--dropdown-popover-option-active-border-color)' : 'transparent'),
  ...borderRadius('var(--epods--border-radius-sm)'),
  ...($isHighlighted && { backgroundColor: '#E5EFFA' }),
  cursor: $disabled ? 'default' : 'pointer',
  paddingTop: $disabled ? '0px' : listType === 'icons' ? '12px' : optionTopPadding[size],
  paddingRight: $disabled ? '10px' : listType === 'icons' ? '16px' : optionRightPadding[size],
  paddingBottom: $disabled ? '0px' : listType === 'icons' ? '13px' : optionBottomPadding[size],
  paddingLeft: $disabled ? '10px' : listType === 'icons' ? '10px' : optionLeftPadding[size],
});
