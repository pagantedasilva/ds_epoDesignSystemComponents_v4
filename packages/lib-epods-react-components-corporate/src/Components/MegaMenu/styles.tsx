import { styled } from 'styletron-react';
import type { StyleObject } from 'styletron-react';
import { focusRingInset } from '../../Themes/base/focusRing';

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
    backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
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

export const listItemStyling = {
  ...commonStyles,
  ':focus-within': {
    ...focusRingInset,
  },
};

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
    ...focusRingInset,
  },
  ...commonFocusVisibleValue,
};

export const ahrefStyling: StyleObject = {
  display: 'block',
  width: '100%',
  color: 'var(--epods--color-corporate-cool-grey-15)',
  ':hover, :active': {
    textDecoration: 'none',
    cursor: 'pointer',
  },
  ':active': {
    color: 'var(--epods--color-corporate-cool-grey-15)',
  },
  ...commonFocusVisibleValue,
};

export const typeButtonStyling: StyleObject = {
  ...commonButtonUnsetStyles,
  fontFamily: 'inherit',
  fontSize: 'inherit',
  lineHeight: 'inherit',
  fontWeight: 'inherit',
  ...commonFocusVisibleValue,
};

export const parentStyle = {
  display: 'flex',
  height: '100%',
};

export const inFocusStyle = {
  backgroundColor: 'var(--epods--color-corporate-cool-grey-94)',
  width: '100%',
  flex: 1,
};

export const level1Style = {
  display: 'flex',
  width: '100%',
  minWidth: '495px',
  justifyContent: 'flex-end',
  paddingTop: 'var(--epods--space-inset-xl2)',
  paddingRight: 'var(--epods--space-inset-m2)',
  paddingBottom: 'var(--epods--space-inset-xl2)',
  paddingLeft: 'var(--epods--space-inset-l)',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-97)',
};

export const level2Style = {
  width: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-94)',
  minWidth: '520px',
};

export const level3SpaceStyle = {
  width: '100%',
  flex: 1,
  backgroundColor: 'var(--epods--color-corporate-cool-grey-92)',
};

export const childStyle = {
  paddingTop: 'var(--epods--space-inset-xl2)',
  paddingRight: 'var(--epods--space-inset-m2)',
  paddingBottom: 'var(--epods--space-inset-xl2)',
  paddingLeft: 'var(--epods--space-inset-l)',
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
};

export const headerMobileStyling: StyleObject = {
  paddingBottom: 'var(--epods--space-inset-m2)',
  paddingLeft: 'var(--epods--space-inset-m)',
};

export const DesktopBreakpointWrapper = styled('div', () => ({
  '@media screen and (max-width: 768px)': {
    display: 'none',
  },
}));
