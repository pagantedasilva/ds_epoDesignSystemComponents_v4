import { StyleObject } from 'styletron-react';
import { TInsertCardSize } from './types';

//card styles
export const rootStyles: StyleObject = {
  position: 'relative',
  ':hover': {
    boxShadow: '0 6px 12px 0 rgba(94, 124, 143, 0.40)',
  },
  ':hover .copy-btn': {
    opacity: 1,
    visibility: 'visible',
  },
  ':focus-within .copy-btn': {
    opacity: 1,
    visibility: 'visible',
  },
};

export const bodyStyle: StyleObject = {
  paddingTop: 'var(--epods--space-inset-s)',
  paddingRight: 'var(--epods--space-inset-s)',
  paddingBottom: 'var(--epods--space-inset-s)',
  paddingLeft: 'var(--epods--space-inset-s)',
};

export const innerContentWrapper = (size: TInsertCardSize): StyleObject => {
  const sfx = size === 'compact' ? 'c5' : 'c6';
  return {
    margin: 0,
    lineHeight: `var(--epods--line-height-${sfx})`,
    fontSize: `var(--epods--font-size-${sfx})`,
    fontWeight: 'var(--epods--text-regular-font-weight)',
  };
};

export const outContentWrapper = (expanded: boolean, size: TInsertCardSize): StyleObject => {
  const padding = size == 'compact' ? '28px' : '22px';
  const collapsedHeight = size === 'compact' ? '68px' : '56px';
  return {
    maxHeight: expanded ? 'none' : collapsedHeight,
    overflow: 'hidden',
    paddingBottom: expanded ? padding : '0',
  };
};

export const expandButtonFadeBG = (size: TInsertCardSize): StyleObject => {
  return {
    position: 'absolute',
    right: 0,
    bottom: 0,
    height: size === 'compact' ? '28px' : '22px',
    width: '150px',
    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.00) 2.73%, var(--epods--color-bg) 16.94%)',
    pointerEvents: 'none',
  };
};

export const expandButtonStyles: StyleObject = {
  position: 'absolute',
  right: 0,
  bottom: 0,
};

export const copyButtonStyles: StyleObject = {
  opacity: 0,
  visibility: 'hidden',
  display: 'inline-flex',
  alignItems: 'center',
  transition: 'opacity 0.2s ease',
};

export const cardHeaderH5Styles: StyleObject = {
  fontSize: 'var(--epods--font-size-h5)',
  fontWeight: 'var(--epods--text-semibold-font-weight)',
  lineHeight: 'var(--epods--line-height-h5)',
};

export const cardHeaderH6Styles: StyleObject = {
  fontSize: 'var(--epods--font-size-h6)',
  fontWeight: 'var(--epods--text-semibold-font-weight)',
  lineHeight: 'var(--epods--line-height-h6)',
};
