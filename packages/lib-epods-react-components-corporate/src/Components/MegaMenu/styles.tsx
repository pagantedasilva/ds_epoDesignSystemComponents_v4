import { styled } from 'styletron-react';
import type { StyleObject } from 'styletron-react';
import { focusRingInset } from '../../Themes/base/focusRing';

const LIST_MIN_WIDTH = '256px';
const LIST_MAX_WIDTH = '520px';
const MENU_XL_BREAKPOINT = '1576px';
const MENU_SM_BREAKPOINT = '768px';
export const MENU_COLUMN_MAX_WIDTH = '472px';

const commonFocusVisibleValue = {
  ':focus-visible': {
    outline: '0 !important',
  },
};

const commonStyles = {
  paddingTop: 'var(--epods--space-inset-xs2)',
  paddingRight: 'var(--epods--space-inset-xs2)',
  paddingBottom: 'var(--epods--space-inset-xs2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  fontSize: 'var(--epods--font-size-list)',
  lineHeight: 'var(--epods--line-height-h3)',
  fontWeight: 'var(--epods--text-bold-font-weight)',
  ':hover': {
    backgroundColor: 'var(--epods--color-bg-megamenu-hover)',
    cursor: 'pointer',
  },
};

export const commonButtonUnsetStyles: StyleObject = {
  appearance: 'none' as const,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  width: '100%',
  textAlign: 'inherit',
  color: 'inherit',
};

export const closeButtonStyles = {
  position: 'absolute !important' as any, // was TS error in styletron when set important
  top: 'var(--epods--space-inset-m)',
  right: 'var(--epods--space-inset-l)',
};

export const listItemStyling = (isActive?: boolean): StyleObject => ({
  ...commonStyles,
  paddingTop: '0',
  paddingRight: '0',
  paddingBottom: '0',
  paddingLeft: '0',
  backgroundColor: isActive ? 'var(--epods--color-bg-megamenu-hover)' : undefined,
  ':focus-within': {
    backgroundColor: 'var(--epods--color-bg-megamenu-hover)',
    ...focusRingInset,
  },
});

export const backButtonStyling: StyleObject = {
  ...commonButtonUnsetStyles,
  ...commonStyles,
  fontFamily: 'inherit',
  fontSize: 'inherit',
  lineHeight: 'inherit',
  maxWidth: '100%',
  paddingRight: 'var(--epods--space-inset-m)',
  paddingLeft: 'var(--epods--space-inset-xxs)',
  ':focus': {
    backgroundColor: 'var(--epods--color-bg-megamenu-hover)',
    ...focusRingInset,
  },
  ...commonFocusVisibleValue,
};

export const ahrefStyling: StyleObject = {
  display: 'block',
  width: '100%',
  paddingTop: 'var(--epods--space-inset-xs2)',
  paddingRight: 'var(--epods--space-inset-xs2)',
  paddingBottom: 'var(--epods--space-inset-xs2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  color: 'var(--epods--color-text-primary) !important' as any,
  ':hover, :active': {
    textDecoration: 'none',
    cursor: 'pointer',
  },
  ':active': {
    color: 'var(--epods--color-text-primary)',
  },
  ...commonFocusVisibleValue,
};

export const typeButtonStyling: StyleObject = {
  ...commonButtonUnsetStyles,
  fontFamily: 'inherit',
  fontSize: 'inherit',
  lineHeight: 'inherit',
  fontWeight: 'inherit',
  paddingTop: 'var(--epods--space-inset-xs2)',
  paddingRight: 'var(--epods--space-inset-xs2)',
  paddingBottom: 'var(--epods--space-inset-xs2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  ...commonFocusVisibleValue,
};

export const rootMenuBackgroundContainer = (isLevel3Enabled: boolean): StyleObject => {
  return {
    background: `linear-gradient(to right, var(--epods--color-bg-light) 0 50%, ${isLevel3Enabled ? 'var(--epods--color-bg-megamenu-level3)' : 'var(--epods--color-bg-megamenu-level2)'} 50% 100%)`,
    width: '100%',
  };
};

export const parentStyle: StyleObject = {
  display: 'flex',
  height: '100%',
  position: 'relative',
  maxWidth: MENU_XL_BREAKPOINT,
  margin: '0 auto',
};

export const inFocusStyle = {
  backgroundColor: 'var(--epods--color-bg-megamenu-level2)',
  width: '100%',
  flex: 1,
};

export const level1Style = {
  width: '100%',
  minWidth: LIST_MIN_WIDTH,
  paddingTop: 'var(--epods--space-inset-xl2)',
  paddingRight: 'var(--epods--space-inset-m2)',
  paddingBottom: 'var(--epods--space-inset-xl2)',
  paddingLeft: 'var(--epods--space-inset-l)',
  backgroundColor: 'var(--epods--color-bg-light)',
  display: 'block',
};

export const level2Style = {
  MaxWidth: LIST_MAX_WIDTH,
  minWidth: LIST_MIN_WIDTH,
  backgroundColor: 'var(--epods--color-bg-megamenu-level2)',
};

export const level3SpaceStyle = {
  width: '100%',
  minWidth: LIST_MIN_WIDTH,
  flex: 1,
  backgroundColor: 'var(--epods--color-bg-megamenu-level3)',
};

export const childStyle = {
  paddingTop: 'var(--epods--space-inset-xl2)',
  paddingRight: 'var(--epods--space-inset-m2)',
  paddingBottom: 'var(--epods--space-inset-xl2)',
  paddingLeft: 'var(--epods--space-inset-m2)',
};

export const level1ByColumnTypeContainerStyle = (layoutColumnsType: number): StyleObject => {
  return {
    ...level1Style,
    flex: layoutColumnsType === 3 ? '0 0 35%' : '0 0 40%',
  };
};

export const level2ContainerStyle = (layoutColumnsType: number, isLevel3Enabled: boolean): StyleObject => {
  return {
    ...level2Style,
    ...childStyle,
    flex: layoutColumnsType === 3 && isLevel3Enabled ? '0 0 33%' : 1,
  };
};

export const level3ContainerStyle = {
  ...childStyle,
  paddingRight: 'var(--epods--space-inset-l)',
  ...level3SpaceStyle,
};

export const menuContainerStyle: StyleObject = {
  listStyleType: 'none',
  padding: '0px',
  margin: '0px',
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
};

export const headerDesktopStyling: StyleObject = {
  paddingBottom: 'var(--epods--space-inset-xl2)',
  paddingLeft: 'var(--epods--space-inset-m)',

  [`@media screen and (min-width: ${MENU_XL_BREAKPOINT})`]: {
    width: '468px',
  },
};

export const headerMobileStyling: StyleObject = {
  paddingTop: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-m2)',
  paddingLeft: 'var(--epods--space-inset-m)',
  paddingRight: 'var(--epods--space-inset-m)',
};

export const DesktopBreakpointWrapper = styled('div', () => ({
  [`@media screen and (max-width: ${MENU_SM_BREAKPOINT})`]: {
    display: 'none',
  },
}));
