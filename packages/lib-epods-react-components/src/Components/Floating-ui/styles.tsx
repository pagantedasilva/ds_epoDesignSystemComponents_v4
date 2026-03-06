import type { StyleObject } from 'styletron-react';
import { IMenuItem, IStylesOverrides, MultiLabel } from './types';

export const ulListWrapperStyles = (overrides?: StyleObject, renderInPortal?: boolean) =>
  ({
    ...(!renderInPortal && { overflowY: 'scroll' }),
    ...overrides,
  }) as StyleObject;

export const ulStyles = (
  globalOverrides: StyleObject = {},
  itemOverrides: StyleObject = {},
  floatingStyles: StyleObject = {},
  renderInPortal?: boolean
): StyleObject => ({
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
  ...(!renderInPortal && { overflow: 'visible' }),
  ...floatingStyles,
  top: '-15px', // TODO: Fix hardcoded value
  ...globalOverrides,
  ...itemOverrides,
});

export const menuItemWrapperStyles = (
  isOpen: boolean,
  globalOverrides: IStylesOverrides['itemWrapperStyles'],
  itemOverrides: IStylesOverrides['itemWrapperStyles'],
  item: IMenuItem
): StyleObject => {
  const resolvedGlobalOverrides =
    typeof globalOverrides === 'function' ? globalOverrides({ isOpen, item }) : globalOverrides || {};

  const resolvedItemOverrides =
    typeof itemOverrides === 'function' ? itemOverrides({ isOpen, item }) : itemOverrides || {};

  return {
    backgroundColor: 'transparent',
    outline: 'none',
    padding: '0',
    listStyleType: 'none',
    border: isOpen ? 'var(--epods--list-item-hover-border)' : 'var(--epods--list-item-transparent-border)',
    borderRadius: isOpen ? 'var(--epods--list-item-border-radius)' : undefined,
    ':focus': hoverFocusLiCss,
    ':focus-visible': hoverFocusLiCss,
    ...resolvedGlobalOverrides,
    ...resolvedItemOverrides,
  };
};

export const complexItemWrapperStyles = (
  globalOverrides: IStylesOverrides['itemWrapperStyles'],
  itemOverrides: MultiLabel['wrapperStyles'],
  item: IMenuItem,
  isOpen: boolean = false
): StyleObject => {
  const resolvedGlobalOverrides =
    typeof globalOverrides === 'function' ? globalOverrides({ isOpen, item }) : globalOverrides || {};
  const resolveditemOverrides =
    typeof itemOverrides === 'function' ? itemOverrides({ isOpen, item }) : itemOverrides || {};

  return {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...resolvedGlobalOverrides,
    ...resolveditemOverrides,
  };
};

const hoverFocusLiCss: StyleObject = {
  border: 'var(--epods--list-item-hover-border)',
  borderRadius: 'var(--epods--list-item-border-radius)',
};

export const menuItemRootStyles = (
  disabled: boolean,
  globalOverrides: IStylesOverrides['menuItemRootStyles'],
  itemOverrides: IStylesOverrides['menuItemRootStyles'],
  item: IMenuItem,
  isOpen: boolean = false
): StyleObject => {
  const resolvedGlobalOverrides =
    typeof globalOverrides === 'function' ? globalOverrides({ isOpen, item }) : globalOverrides || {};

  const resolvedItemOverrides =
    typeof itemOverrides === 'function' ? itemOverrides({ isOpen, item }) : itemOverrides || {};

  return {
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
      color: 'var(--epods--color-text-disabled) !important',
    },
    ...resolvedGlobalOverrides,
    ...resolvedItemOverrides,
  };
};

export const menuItemContentStyles = (
  globalOverrides: StyleObject = {},
  itemOverrides: StyleObject = {}
): StyleObject => ({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  ...globalOverrides,
  ...itemOverrides,
});

export const menuItemLabelStyles = (size: string, globalOverrides = {}, itemOverrides = {}): StyleObject => ({
  fontFamily: 'var(--epods--font-base)',
  fontWeight: '100',
  fontSize:
    size === 'compact'
      ? 'var(--epods--dropdown-compact-font-size)'
      : size === 'large'
        ? 'var(--epods--dropdown-large-font-size)'
        : size === 'mini'
          ? 'var(--epods--dropdown-mini-font-size)'
          : 'var(--epods--dropdown-default-font-size)',
  ...globalOverrides,
  ...itemOverrides,
});

export const menuSeparatorStyles = (
  globalOverrides: StyleObject = {},
  itemOverrides: StyleObject = {},
  orientation: 'horizontal' | 'vertical' = 'horizontal'
): StyleObject => ({
  ...(orientation === 'horizontal'
    ? { borderTop: '1px solid var(--epods--color-border-light)', width: '95%', marginTop: 0, marginBottom: 0 }
    : {
        height: 'var(--epods--space-inset-m)',
        borderLeft: '2px solid var(--epods--color-border-light)',
      }),
  ...globalOverrides,
  ...itemOverrides,
});

export const contextMenuRootStyle = (menuProps: any): StyleObject => ({
  position: 'absolute',
  top: `${menuProps.anchorPoint.y}px`,
  left: `${menuProps.anchorPoint.x}px`,
  height: '0px',
  width: '0px',
});
