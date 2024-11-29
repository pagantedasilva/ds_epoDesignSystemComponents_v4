/* Media queries for each breakpoint */
/* @media (min-width: 1200px) { 
  width: 894px;
}
@media (max-width: 1199px) and (min-width: 992px) { 
  width: 728px;
}
@media (max-width: 991px) and (min-width: 768px) {
  width: 624px;
}
@media (max-width: 767px) and (min-width: 576px) {
  width: 536px;
}
@media (max-width: 575px) { 
  width: 344px;
} */

import { StyleObject } from 'src/Themes';

export const ItemListXLBreakpoint = '@media screen and (max-width: 1200px)';
export const ItemListLGBreakpoint = '@media screen and (max-width: 992px)';
export const ItemListMDBreakpoint = '@media screen and (max-width: 768px)';
export const ItemListSMBreakpoint = '@media screen and (max-width: 510px)';

export const itemListStyles = (disableResponsiveness) => ({
  ':hover': {
    backgroundColor: '#fff',
  },
});

export const itemListImageStyles = (disableResponsiveness) => {
  const _responsiveness = disableResponsiveness
    ? {}
    : {
        [ItemListSMBreakpoint]: {
          height: 'auto',
          marginRight: '0',
          marginBottom: 'var(--epods--space-inset-m)',
        },
      };

  return {
    width: 'auto',
    height: '150px',
    aspectRatio: '18 / 10',
    overflow: 'hidden',
    position: 'relative',
    borderRadius: '4px',
    display: 'flex',
    flexShrink: '0',
    marginRight: 'var(--epods--space-inset-m)',
    marginBottom: '0',
    backgroundColor: 'var(--epods--color-bg-canvas)',
    ..._responsiveness,
  } as StyleObject;
};

export const itemListWidthStyles = (disableResponsiveness) => {
  const _responsiveness = disableResponsiveness
    ? {}
    : {
        [ItemListSMBreakpoint]: {
          flexDirection: 'column',
        },
      };

  return {
    width: '100%',

    ':has(a.epo-item-title:focus)': {
      borderRadius: '8px',
      outline: 'none',
      border: '3px solid #066AE3',
    },

    /* padding:'2px', */
    border: '3px solid transparent',

    /* ':hover': {
    backgroundColor: '#fff',
  }, */

    ..._responsiveness,
  };
};

export const itemListLongText = (disableResponsiveness) => {
  const _responsiveness = disableResponsiveness
    ? {}
    : {
        [ItemListSMBreakpoint]: {
          whiteSpace: 'normal',
          wordWrap: 'break-word',
          overflowWrap: 'break-word',
        },
      };

  return {
    textDecoration: 'none',
    color: 'inherit',
    ..._responsiveness,

    ':hover': {
      textDecoration: 'underline',
      textDecorationColor: '#21252C',
      textDecorationThickness: '1px',
      //backgroundColor:'red'
    },
    ':focus': {
      textDecoration: 'underline',
      textDecorationColor: '#21252C',
      textDecorationThickness: '1px',
      outline: 'none !important',
    },
  };
};

export const itemListArrowStyles = (disableResponsiveness) => {
  const _responsiveness = disableResponsiveness
    ? {}
    : {
        [ItemListSMBreakpoint]: {
          display: 'none',
          marginLeft: '0px',
        },
      };
  return {
    alignItems: 'center',
    display: 'flex',
    marginLeft: '50px',

    ..._responsiveness,
  };
};

export const itemListArrowMobileStyles = (disableResponsiveness) => {
  const _responsiveness = disableResponsiveness
    ? {}
    : {
        [ItemListSMBreakpoint]: {
          display: 'block',
          marginBottom: 'var(--epods--space-inset-negative-m)',
        },
      };
  return {
    textAlign: 'right',
    width: '100%',
    display: 'none',

    ..._responsiveness,
  } as StyleObject;
};

export const itemListFlexStyles = (disableResponsiveness) => {
  const _responsiveness = disableResponsiveness
    ? {}
    : {
        [ItemListSMBreakpoint]: {
          flexDirection: 'column',
        },
      };

  return {
    alignItems: 'center',

    ..._responsiveness,
  };
};
