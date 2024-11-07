import { reduce } from 'lodash';
import { relative } from 'path';
import { StyleObject } from 'src/Themes';

export const CorporateNavigatorMDBreakpoint = '@media screen and (max-width: 768px)';
export const CorporateNavigatorSMBreakpoint = '@media screen and (max-width: 300px)';

export const controlledCarouselStyles: (showNavigators: boolean) => StyleObject = (showNavigators) => ({
   /*  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    borderRadius: '4px',
    maxWidth:'160px',
  
    '&:focus:not(:active)': {
      boxShadow: showNavigators ? '0 0 5px #00D3FF' : '0 4px 8px rgba(0, 0, 0, 0.1)',
      border: '2px solid #00D3FF',
      borderRadius: showNavigators ? 'none' : '4px',
    }, */
   // backgroundColor: showNavigators ? '#0262CA' : '#ECF2F9',
  });

  export const primeCarouselStyles: StyleObject = {
    [CorporateNavigatorMDBreakpoint]: {
      //display: 'none',
    },
    position:'relative'
  };

  export const carouselNavigatorStyles: StyleObject = {
    [CorporateNavigatorMDBreakpoint]: {
      //display: 'none',
    }, 
    position:'absolute',
    //bottom: 0,
    left: '50%',
    transform: 'translateY(-50%) translateX(-50%)', 
  };