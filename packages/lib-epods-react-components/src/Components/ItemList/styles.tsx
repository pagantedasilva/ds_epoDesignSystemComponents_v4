import { StyleObject } from '../../Themes';
import { focusRingInset } from '../../Themes/base/focusRing';
import { borderRadius, marginSize } from '../../Utilities/utils/Theming';

export const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
};
export const splitButtonStyle = {
  ':focus': focusRingInset,
  aspectRatio: '1 / 1 !important',
  minWidth: 'unset !important',
  overflow: 'hidden',
  width: 'auto !important',
  borderTop: '0',
  borderBottom: '0',
  borderRight: '0',
  borderLeft: '0',
};

export const ListItemStyle = ({
  $selected,
  $isHighlighted,
  $disabled,
  size,
  isCustom,
}: {
  $isHighlighted: boolean;
  size?: string;
  $disabled?: boolean;
  $selected: boolean;
  isCustom?: boolean;
}) => {
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: 'var(--epods--font-secondary)',
    fontWeight: '100',
    fontSize:
      size === 'compact'
        ? 'var(--epods--dropdown-compact-font-size)'
        : size === 'large'
          ? 'var(--epods--dropdown-large-font-size)'
          : size === 'mini'
            ? 'var(--epods--dropdown-mini-font-size)'
            : 'var(--epods--dropdown-default-font-size)',
    ...marginSize('0', 'var(--epods--space-inset-xs)', 'var(--epods--space-inset-xs)', 'var(--epods--space-inset-xs)'),
    borderRadius: 'var(--epods--list-item-border-radius)',
    border: 'var(--epods--list-item-transparent-border)',
    ':disabled, [aria-disabled="true"]': {
      backgroundColor: 'transparent !important',
      color: 'var(--epods--color-text-disabled)',
    },
  } as StyleObject;
};

export const basicItemOptionStyle = (selected, isSplitOpen, size = 'default') => ({
  display: 'flex',
  alignItems: 'center',
  overflow: 'hidden',
  width: '100%',
  minHeight: size == 'compact' ? '20px' : '26px',
  backgroundColor: selected
    ? 'var(--epods--color-bg-active)'
    : isSplitOpen
      ? 'var(--epods--color-bg-tertiary-active)'
      : 'transparent',
  borderRadius: '4px',
  ':hover': {
    backgroundColor: isSplitOpen ? 'var(--epods--color-bg-tertiary-active)' : 'var(--epods--color-bg-visited)',
  },
});

export const utilEnhancerStyle = { marginRight: 'var(--epods--space-inset-s)' };
