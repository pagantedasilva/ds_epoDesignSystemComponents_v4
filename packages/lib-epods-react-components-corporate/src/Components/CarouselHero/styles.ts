import { CSSProperties } from 'react';
import { StyleObject } from 'styletron-react';
import { CarouselHeroNavLayout, CAROUSEL_HERO_NAV_LAYOUT } from './types';

export const CorporateNavigatorLGBreakpoint = '@media screen and (max-width: 991px)';
export const CorporateNavigatorMDBReakpoint = '@media screen and (max-width: 767px)';

export const carouselHeroContainerStyles: StyleObject = {
  position: 'relative',
  maxWidth: 'var(--epods--carousel-hero-max-width)',
};

export const carouselHeroNavigatorContainerStyles: StyleObject = {
  position: 'absolute',
  left: '50%',
  transform: 'translateY(-50%) translateX(-50%)',
  width: 'auto',
};

export const carouselHeroBaseWrapperStyles: StyleObject = {
  position: 'relative',
  width: '100%',
  display: 'grid',
  overflow: 'hidden',
};

export const activeCardContainerStyles: CSSProperties = {
  display: 'grid',
  position: 'relative',
};

export const activeCardStyles = {
  gridArea: '1 / 1',
  position: 'relative',
  width: '100%',
} as const;

export const carouselHeroNavButtonStyles = (isPrevDirection: boolean, layout: CarouselHeroNavLayout): StyleObject => {
  const highlight = layout === CAROUSEL_HERO_NAV_LAYOUT.HIGHLIGHT;
  const edgeInset = 'var(--epods--space-inset-m2)';

  let left: string | undefined;
  let right: string | undefined;
  if (isPrevDirection) {
    left = highlight ? '0' : edgeInset;
  } else {
    right = highlight ? '0' : edgeInset;
  }

  let transform: string;
  if (highlight && isPrevDirection) {
    transform = 'translate(-50%, -50%)';
  } else if (highlight) {
    transform = 'translate(50%, -50%)';
  } else {
    transform = 'translateY(-50%)';
  }

  return {
    position: 'absolute',
    top: '50%',
    left,
    right,
    transform,
    zIndex: highlight ? 2 : 3,
    [CorporateNavigatorLGBreakpoint]: {
      display: 'none',
    },
  };
};

export const inactiveSlidePreloadStyles: CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  border: 0,
  pointerEvents: 'none',
};
