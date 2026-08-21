import { StyleObject } from '../../Themes';
import { focusRingInset } from '../../Themes/base/focusRing';
import { marginSize } from '../../Utilities/utils/Theming';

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
  const fontSize = {
    default: 'var(--epods--dropdown-default-font-size)',
    compact: 'var(--epods--dropdown-compact-font-size)',
    large: 'var(--epods--dropdown-large-font-size)',
    mini: 'var(--epods--dropdown-mini-font-size)',
  };

  const _marginSize = 'var(--epods--space-inset-xs)';

  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: 'var(--epods--font-base)',
    fontWeight: '100',
    fontSize: fontSize[size ?? 'default'],
    ...marginSize('0', _marginSize, _marginSize, _marginSize),
    borderRadius: 'var(--epods--list-item-border-radius)',
    border: 'var(--epods--list-item-transparent-border)',
    ':disabled, [aria-disabled="true"]': {
      backgroundColor: 'transparent !important',
      color: 'var(--epods--color-text-disabled)',
    },
  } as StyleObject;
};

export const basicItemOptionStyle = (selected: boolean, isSplitOpen: boolean, size = 'default') => {
  const getBackgroundColor = () => {
    if (selected) {
      return 'var(--epods--color-bg-active)';
    }

    if (isSplitOpen) {
      return 'var(--epods--color-bg-tertiary-active)';
    }

    return 'transparent';
  };

  return {
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    width: '100%',
    minHeight: size == 'compact' ? '20px' : '26px',
    backgroundColor: getBackgroundColor(),
    borderRadius: 'var(--epods--border-radius)',
    ':hover': {
      backgroundColor: isSplitOpen ? 'var(--epods--color-bg-tertiary-active)' : 'var(--epods--color-bg-visited)',
    },
  };
};

export const utilEnhancerStyle = { marginRight: 'var(--epods--space-inset-s)' };
