import { StyleObject } from '../../Themes';

export const BannerXLBreakpoint = '@media screen and (max-width: 1200px)';
export const BannerLGBreakpoint = '@media screen and (max-width: 992px)';
export const BannerMDBreakpoint = '@media screen and (max-width: 768px)';
export const BannerSMBreakpoint = '@media screen and (max-width: 510px)';

export const wrapperStyles = (imageUrl, aspectRatio, maxWidth, maxHeight) => {
  const styles = {
    maxWidth: maxWidth,
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    aspectRatio: aspectRatio,
    maxHeight:maxHeight,
  } as StyleObject;
  return styles;
};

export const itemStyles = () => {
  const styles = {
    bottom: '10px',
    left: '10px',
    backgroundColor: 'var(--epods--color-corporate-neutral-white-transparent-80)',
    width: 'calc(100% - 20px)',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
    padding: '10px',
  } as StyleObject;
  return styles;
};
