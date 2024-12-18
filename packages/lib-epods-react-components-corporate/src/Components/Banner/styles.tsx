import { StyleObject } from '../../Themes';
import { BannerProps } from './types';

export const BannerXLBreakpoint = '@media screen and (max-width: 1200px)';
export const BannerLGBreakpoint = '@media screen and (max-width: 992px)';
export const BannerMDBreakpoint = '@media screen and (max-width: 768px)';
export const BannerSMBreakpoint = '@media screen and (max-width: 510px)';

export const wrapperStyles = (imageUrl, aspectRatioPercentage, aspectRatio) => {
  const styles = {
    width: '100%',
    maxWidth: '948px',
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    paddingTop: `${aspectRatioPercentage}%`,
    aspectRatio: aspectRatio,
    '@media screen and (max-width: 992px)': {
      minWidth: '500px',
    },
    '@media screen and (max-width: 510px)': {
      maxWidth: '568px',
      maxHeight: '426px',
      flexDirection: 'column',
    },
    '@media screen and (max-width: 300px)': {
      maxWidth: '375px',
      maxHeight: '500px',
      flexDirection: 'column',
    },
  } as StyleObject;
  return styles;
};

export const itemStyles = (aspectRatioPercentage) => {
  const styles = {
    bottom: '10px',
    left: '10px',
    backgroundColor: '#fff',
    width: 'calc(100% - 20px)',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
    padding: '10px',
    opacity: '75%',
    '@media screen and (max-width: 992px)': {
      height: `calc(${aspectRatioPercentage} / 2)`,
    },
  } as StyleObject;
  console.log('ITEMSTYLES', styles);
  return styles;
};
