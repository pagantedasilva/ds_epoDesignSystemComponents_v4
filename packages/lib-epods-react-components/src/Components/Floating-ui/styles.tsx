import type { StyleObject } from 'styletron-react';

export const ulStyles = (ulStylesOverrides: StyleObject = {}, floatingStyles: StyleObject = {}): StyleObject => ({
  padding: 'var(--epods--space-inset-xs)',
  borderRadius: '6px',
  outline: '0',
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--space-inset-s)',
  minWidth: '22.8rem',
  maxWidth: '30rem',
  maxHeight: '80vh',
  overflowY: 'auto',
  boxShadow: 'var(--epods--box-shadow-third-bottom)',
  background: 'var(--epods--color-bg-third-elevation)',
  border: '1px solid lightgrey',
  zIndex: 'var(--epods--zindex-dropdown)',
  ...floatingStyles,
  top: '-15px', // TODO: Fix hardcoded value
  ...ulStylesOverrides,
});

export const menuItemWrapperStyles = (
  isOpen: boolean,
  menuItemWrapperStylesOverrides: StyleObject = {}
): StyleObject => ({
  backgroundColor: 'transparent',
  outline: 'none',
  padding: '0',
  listStyleType: 'none',
  border: isOpen ? 'var(--epods--list-item-hover-border)' : 'var(--epods--list-item-transparent-border)',
  borderRadius: isOpen ? 'var(--epods--list-item-border-radius)' : undefined,
  ':focus': hoverFocusLiCss,
  ':focus-visible': hoverFocusLiCss,
  ...menuItemWrapperStylesOverrides,
});

const hoverFocusLiCss: StyleObject = {
  border: 'var(--epods--list-item-hover-border)',
  borderRadius: 'var(--epods--list-item-border-radius)',
};

export const popoverListItemStyles = (disabled: boolean): StyleObject => ({
  display: 'flex',
  alignItems: 'center',
  borderRadius: 'var(--epods--list-item-border-radius)',
  paddingTop: 'var(--epods--space-inset-xs)',
  paddingRight: 'var(--epods--space-inset-s)',
  paddingBottom: 'var(--epods--space-inset-xs)',
  paddingLeft: 'var(--epods--space-inset-s)',
  justifyContent: 'space-between',
  gap: '7px',
  border: 'var(--epods--list-item-transparent-border)',
  cursor: disabled ? 'default' : 'pointer',
  ':hover': {
    backgroundColor: disabled ? undefined : 'var(--epods--color-bg-visited)',
  },
  ':disabled, [aria-disabled="true"]': {
    backgroundColor: 'transparent !important',
    color: 'var(--epods--color-text-disabled)',
  },
});

export const popoverListItemContentStyles: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
};

export const popoverListItemLabelStyles = (size: string): StyleObject => ({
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
});

export const popoverSeparatorStyles: StyleObject = {
  borderTop: '1px solid var(--epods--color-border-light)',
  width: '95%',
  marginTop: 0,
  marginBottom: 0,
};

export const contextMenuRootStyle = (menuProps: any): StyleObject => ({
  position: 'absolute',
  top: `${menuProps.anchorPoint.y}px`,
  left: `${menuProps.anchorPoint.x}px`,
  height: '0px',
  width: '0px',
});
