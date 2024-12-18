import { StyleObject } from '../../Themes';
import { BannerProps } from './types';

export const BannerXLBreakpoint = '@media screen and (max-width: 1200px)';
export const BannerLGBreakpoint = '@media screen and (max-width: 992px)';
export const BannerMDBreakpoint = '@media screen and (max-width: 768px)';
export const BannerSMBreakpoint = '@media screen and (max-width: 510px)';

export const rightButtonsStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-xs2)',
} as StyleObject;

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
      maxWidth: '500px',
    },
    '@media screen and (max-width: 768px)': {
      maxWidth: '768px',
      maxHeight: '576px',
      flexDirection: 'column',
    },
  } as StyleObject;
  return styles;
};

export const itemStyles = () => {
  return {
    bottom: '10px',
    left: '10px',
    backgroundColor: '#fff',
    width: 'calc(100% - 20px)',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
    padding: '10px',
    opacity: '75%',
  } as StyleObject;
};
