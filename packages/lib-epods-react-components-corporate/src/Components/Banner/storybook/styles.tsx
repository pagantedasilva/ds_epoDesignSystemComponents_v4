import { StyleObject } from '../../../Themes';

export const mediaStyles = () => {
  return {
    '@media screen and (max-width: 992px)': {
      maxWidth: '500px',
    },
    '@media screen and (max-width: 768px)': {
      maxWidth: '768px',
      maxHeight: '576px',
      flexDirection: 'column',
    },
  } as StyleObject;
};
