import { StyleObject } from 'styletron-standard';

export const filtersWrapperStyles = (size: 'compact' | 'mini'): StyleObject => {
  const verticalPadding = size === 'compact' ? '24px' : '16px'; // theese vars are not presented in neutral theme
  return {
    paddingTop: verticalPadding,
    paddingBottom: verticalPadding,
  };
};

export const innerContentStyles: StyleObject = {
  background: 'var(--epods--color-bg-canvas)',
};

export const feedBackBgWrapper: StyleObject = {
  bottom: 0,
  left: 0,
  right: 0,
  height: '88px',
  pointerEvents: 'none',
  background:
    'linear-gradient(0deg, var(--global-color-bg-transparent, rgba(255, 255, 255, 0.00)) -40.34%, var(--global-color-bg, #FFF) 27.44%, var(--global-color-bg-transparent, rgba(255, 255, 255, 0.00)) 155.47%)',
};

export const panelHeaderH2Styles: StyleObject = {
  fontSize: 'var(--epods--font-size-h4)',
  fontWeight: 'var(--epods--text-semibold-font-weight)',
  lineHeight: 'var(--epods--line-height-h4)',
};
