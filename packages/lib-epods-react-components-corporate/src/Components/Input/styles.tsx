import { ConfigurationOverride } from 'baseui/helpers/overrides';
import { focusRing } from '../../Themes/base/focusRing';

export const rootStyles = ({
  $disabled,
  $isFocused,
  error,
  positive,
  disableFocusRing,
}: {
  $isFocused?: boolean;
  $disabled?: boolean;
  error?: boolean;
  positive?: boolean;
  disableFocusRing?: boolean;
}): ConfigurationOverride => {
  const borderColor = positive
    ? 'var(--epods--input-border-positive)'
    : error
      ? 'var(--epods--input-border-error)'
      : $disabled
        ? 'var(--epods--input-border-disabled)'
        : 'var(--epods--input-border)';

  return {
    ':hover': undefined,
    borderTopColor: borderColor,
    borderBottomColor: borderColor,
    borderLeftColor: borderColor,
    borderRightColor: borderColor,
    backgroundColor: $disabled ? 'var(--epods--input-fill-disabled)' : {},
    ...($isFocused && !disableFocusRing ? focusRing : {}),
  };
};

export const visibilityButtonStyles: ConfigurationOverride = {
  height: 'var(--epods--input-visibility-button-size)',
  paddingTop: 'var(--epods--input-visibility-button-vertical-padding)',
  paddingRight: 'var(--epods--input-visibility-button-horizontal-padding)',
  paddingBottom: 'var(--epods--input-visibility-button-vertical-padding)',
  paddingLeft: 'var(--epods--input-visibility-button-horizontal-padding)',
  width: 'var(--epods--input-visibility-button-size)',
  ':hover': {
    backgroundColor: 'transparent',
  },
  ':focus': {
    ...focusRing,
  },
};
