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
  display: 'var(--epods--dropdown-popover-option-tick-display)',
  width: '24px',
  height: '24px',
  paddingRight: 'var(--epods--space-inset-xxs)',
};
export const optionText = { display: 'flex' };
