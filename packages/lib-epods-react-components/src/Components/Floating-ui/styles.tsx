import type { StyleObject } from 'styletron-react';

export const ulStyles = (ulStylesOverrides, floatingStyles): StyleObject => {
  return {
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
  };
};

export const singleItemStyles = (isOpen, singleItemStylesOverrides): StyleObject => {
  return {
    backgroundColor: 'transparent',
    outline: 'none',
    padding: '0',
    listStyleType: 'none',
    border: isOpen ? 'var(--epods--list-item-hover-border)' : 'var(--epods--list-item-transparent-border)',
    borderRadius: isOpen ? 'var(--epods--list-item-border-radius)' : undefined,
    ':focus': hoverFocusLiCss,
    ':focus-visible': hoverFocusLiCss,
    ...singleItemStylesOverrides,
  };
};

const hoverFocusLiCss = {
  border: 'var(--epods--list-item-hover-border)',
  borderRadius: 'var(--epods--list-item-border-radius)',
};

export const contextMenuRootStyle = (menuProps: any) => {
  return {
    position: 'absolute' as 'absolute',
    top: `${menuProps.anchorPoint.y}px`,
    left: `${menuProps.anchorPoint.x}px`,
    height: '0px',
    width: '0px',
  };
};
