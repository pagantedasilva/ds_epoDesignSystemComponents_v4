import { StyleObject } from 'styletron-react';
import { circleRadius, radiusLeft, radiusRight } from './components//helpers';
import { borderRadius, paddingSize, borderWidth } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

export const CorporateNavigatorLGBreakpoint = '@media screen and (max-width: 991px)';

export const CorporateNavigatorXSBreakpoint = '@media screen and (max-width: 300px)';

export const carouselHeroNavigatorWrapper: StyleObject = {
  backgroundColor: 'var(--epods--carousel-bg)',
  borderRadius: 'var(--epods--carousel-hero-navigator-border-radius)',

  [CorporateNavigatorXSBreakpoint]: {
    gap: 'var(--epods--space-inset-xxs)',
  },
};

export const tabContainerPadding: StyleObject = paddingSize(
  'var(--epods--space-inset-xs2)',
  'var(--epods--space-inset-xs2)',
  'var(--epods--space-inset-xs2)',
  'var(--epods--space-inset-xs2)'
);

export const tabContainer: StyleObject = {
  display: 'flex',
  justifyContent: 'flex-start',

  flexGrow: 1,
  flexShrink: 1,
  flexBasis: 0,

  height: 'var(--epods--carousel-tab-container-height)',
  minWidth: 'var(--epods--carousel-tab-container-min-width)',
  maxWidth: 'var(--epods--carousel-tab-container-max-width)',

  boxShadow: '0 var(--epods--space-inset-xs2) var(--epods--space-inset-xs2) rgba(0,0,0,0.1)',

  borderRightWidth: 'var(--epods--border-width)',
  borderRightStyle: 'solid',
  borderRightColor: 'var(--epods--carousel-tab-divider-color)',

  ...borderRadius('var(--epods--border-radius)'),

  [CorporateNavigatorXSBreakpoint]: {
    boxShadow: 'none',
  },

  [CorporateNavigatorLGBreakpoint]: {
    height: 'var(--epods--carousel-tab-container-height-small)',
    minWidth: 'var(--epods--carousel-tab-container-max-width-small)',
  },
};

export const tabStyles = (isActive: boolean, index: number): StyleObject => ({
  gap: 'var(--epods--space-inset-xs2)',
  cursor: 'pointer',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  alignSelf: 'stretch',

  backgroundColor: isActive ? 'var(--epods--carousel-tab-bg-active)' : 'var(--epods--carousel-tab-bg)',
  boxShadow: isActive ? 'inset 0 3px 0 var(--epods--carousel-tab-border-top-active)' : 'none',

  ...borderWidth('0'),

  ...(index === 0 ? radiusLeft('var(--epods--border-radius)') : {}),

  ':hover': {
    backgroundColor: 'var(--epods--carousel-tab-bg-hover)',
  },

  ':hover > div': {
    backgroundColor: isActive ? undefined : 'var(--epods--carousel-tab-bg-hover)',
  },

  [CorporateNavigatorXSBreakpoint]: paddingSize(
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)',
    'var(--epods--space-inset-xxs)'
  ),

  [CorporateNavigatorLGBreakpoint]: {
    justifyContent: 'center',
  },
});

export const tabContentStyles: StyleObject = {
  textAlign: 'left',
  overflow: 'hidden',
  whiteSpace: 'normal',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',

  [CorporateNavigatorLGBreakpoint]: {
    display: 'none',
  },
};

export const circleStyles = (isActive: boolean): StyleObject => ({
  ...circleRadius,
  backgroundColor: isActive ? 'var(--epods--carousel-circle-bg-active)' : 'var(--epods--carousel-circle-bg)',
  padding: 0,
  borderWidth: 'var(--epods--border-width)',
  borderStyle: 'solid',
  borderColor: isActive ? 'var(--epods--carousel-circle-border-active)' : 'var(--epods--carousel-circle-border)',

  width: 'var(--epods--carousel-circle-width)',
  height: 'var(--epods--carousel-circle-height)',

  fontSize: 'var(--epods--font-size-tiny)',
  fontFamily: 'var(--epods--font-base-bold)',

  color: isActive ? 'var(--epods--carousel-circle-color-active)' : 'var(--epods--carousel-circle-color)',

  flexShrink: 0,
});

export const circleTextStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--font-size-tiny)',
  lineHeight: 1,
};

export const tabTextStyles: StyleObject = {
  fontFamily: 'var(--epods--font-base-semibold)',
  fontSize: 'var(--epods--carousel-tab-text-font-size)',
  lineHeight: 'var(--epods--carousel-tab-text-font-height)',
  color: 'var(--epods--carousel-tab-text-color)',
};

export const autoplayButtonContainerStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--space-inset-xs2)',
    'var(--epods--space-inset-xs2)',
    'var(--epods--space-inset-xs2)',
    'var(--epods--space-inset-xs2)'
  ),
  ...radiusRight('var(--epods--border-radius)'),

  width: 'var(--epods--carousel-autoplay-button-container-width)',
  height: 'var(--epods--carousel-autoplay-button-container-height)',

  backgroundColor: 'var(--epods--carousel-autoplay-btn-bg)',
  color: 'var(--epods--carousel-autoplay-btn-color)',

  cursor: 'pointer',

  borderStyle: 'none',
  borderWidth: 0,

  boxShadow: '0 var(--epods--space-inset-xxs) var(--epods--space-inset-xs2) rgba(0,0,0,0.1)',

  ':hover': {
    backgroundColor: 'var(--epods--carousel-autoplay-btn-bg-hover)',
  },

  ':hover > div': {
    backgroundColor: 'var(--epods--carousel-autoplay-btn-bg-hover)',
  },

  [CorporateNavigatorLGBreakpoint]: {
    height: 'var(--epods--carousel-autoplay-button-container-height-small)',
  },
};

export const autoplayButtonCircleStyles: StyleObject = {
  ...circleRadius,

  backgroundColor: 'var(--epods--carousel-autoplay-circle-bg)',

  borderWidth: 'var(--epods--border-width)',
  borderStyle: 'solid',
  borderColor: 'var(--epods--carousel-autoplay-circle-border)',

  width: 'var(--epods--carousel-circle-width)',
  height: 'var(--epods--carousel-circle-height)',

  fontSize: 'var(--epods--font-size-tiny)',
  color: 'var(--epods--carousel-autoplay-circle-color)',

  position: 'relative',

  [CorporateNavigatorXSBreakpoint]: {
    gap: 'var(--epods--space-inset-xxs)',
    width: 'var(--epods--carousel-autoplay-circle-width-small)',
    height: 'var(--epods--carousel-autoplay-circle-height-small)',
    boxShadow: 'none',
  },
};
