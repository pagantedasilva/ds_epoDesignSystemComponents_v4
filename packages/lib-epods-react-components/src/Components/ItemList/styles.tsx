import { focusRingInset } from '../../Themes/base/focusRing';
import { borderRadius, marginSize } from '../../Utilities/utils/Theming';
import { StyleObject, Theme, useStyletron } from '../../Themes';
import BorderTop from 'src/Icons/BorderTop';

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

type TUtilClassname = {
  className: any;
  props: any;
  disabled: any;
  isHighlighted: any;
  subItemContent: any;
  selected: any;
  theme: any;
  size: any;
  css?: any;
};

export const utilClassName = ({
  className,
  props,
  disabled,
  isHighlighted,
  subItemContent,
  selected,
  theme,
  size,
}: TUtilClassname) => {
  const _hoverDisabled = disabled ? { borderColor: 'transparent' } : {};

  return {
    ...ListItemStyle({
      ...props,
      ...{
        $disabled: disabled,
        $isHighlighted: isHighlighted,
        $selected: subItemContent ? false : selected,
        $theme: theme,
        size: size,
      },
    }),
    cursor: disabled ? 'default' : 'pointer',
    flexGrow: '1',
    /* ':hover': {
			backgroundColor: 
		}, */
    ':focus-within': {
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'var(--epods--color-border-active)',
      ..._hoverDisabled,
      backgroundColor: 'transparent',
      outline: 'none',
    },
  };
};

export const mainButtonStyle = (item) =>
  ({
    display: 'flex',
    flexGrow: 1,
    alignItems: 'center',
    borderWidth: 0,
    backgroundColor: 'transparent',
    ':focus': {
      outlineWidth: 0,
    },
    width: '100%',
    paddingTop: 'var(--epods--space-inset-xs)',
    paddingBottom: 'var(--epods--space-inset-xs)',
    paddingLeft: 'var(--epods--space-inset-s)',
    paddingRight: item.items && !item.split ? '0' : 'var(--epods--space-inset-s)',
    cursor: item.disabled ? 'unset' : 'pointer',
    color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
    overflow: 'hidden',
    fontFamily: 'var(--epods--font-secondary)',
    fontWeight: '100',
    fontSize: 'var(--epods--dropdown-default-font-size)',
  }) as StyleObject;

export const customLayoutStyle = (item) => {
  if (typeof item.label === 'string') {
    return {
      textOverflow: 'ellipsis',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      ...borderRadius('var(--epods--border-radius)'),
      display: 'flex',
      alignItems: 'center',
      flexGrow: 1,
      textAlign: 'left',
    } as StyleObject;
  }

  return {
    display: 'flex',
    alignItems: 'center',
    textAlign: 'left',
    flexGrow: 1,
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
