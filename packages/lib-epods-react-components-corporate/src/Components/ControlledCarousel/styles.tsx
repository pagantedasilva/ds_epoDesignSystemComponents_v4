import { StyleObject } from '../../Themes';

export const CorporateNavigatorMDBreakpoint = '@media screen and (max-width: 768px)';
export const CorporateNavigatorSMBreakpoint = '@media screen and (max-width: 300px)';

export const primeCarouselStyles: StyleObject = {
  position: 'relative',
};

export const carouselNavigatorStyles: StyleObject = {
  position: 'absolute',
  left: '50%',
  transform: 'translateY(-50%) translateX(-50%)',
  width: '75%',
  [CorporateNavigatorMDBreakpoint]: {
    width: 'auto',
  },
};
