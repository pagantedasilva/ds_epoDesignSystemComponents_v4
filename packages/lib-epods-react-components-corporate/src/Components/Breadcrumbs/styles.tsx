export const rootStyles = ({
  $isFocused,
  $disabled,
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
  return {
    height: 'var(--epods--input-height)',
    ...($isFocused &&
      !error &&
      !positive && {
        borderBottomColor: 'var(--epods--color-corporate-focus-inverted)',
        borderTopColor: 'var(--epods--color-corporate-focus-inverted)',
        borderLeftColor: 'var(--epods--color-corporate-focus-inverted)',
        borderRightColor: 'var(--epods--color-corporate-focus-inverted)',
        boxShadow:
          '0 0 0px 1px var(--epods--color-corporate-focus-inverted), 0 0 0px 3px var(--epods--color-corporate-focus) !important',
      }),
  };
};
