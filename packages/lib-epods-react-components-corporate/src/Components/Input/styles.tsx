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
}) => {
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
