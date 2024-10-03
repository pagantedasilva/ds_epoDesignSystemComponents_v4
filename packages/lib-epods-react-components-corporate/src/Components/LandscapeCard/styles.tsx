import { StyleObject } from "src/Themes";


export const rootStyles = {
  display: 'flex',
  flexDirection: 'var(--epods--landscapecard-flex-direction)' as any, 
  borderRadius: 'var(--epods--border-radius)',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'var(--epods--color-border-light)',
  fontSize: '14px',
  lineHeight: '0px',
  overflow: 'hidden',
  backgroundColor: 'var(--epods--color-border-light)'
} as StyleObject;

export const imageStyles = (imageUrl, aspectRatio, maxHeight) => ({
  width: 'var(--epods--landscapecard-image-width)',
  backgroundImage: 'url(' + imageUrl + ')',
  aspectRatio: aspectRatio,
  backgroundPositionY: '25%',
  backgroundPositionX: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  maxHeight: maxHeight,
  alignSelf: 'center',
} as StyleObject);

export const contentStyles = {
  paddingLeft: 'var(--epods--space-inset-m2)',
  paddingTop: 'var(--epods--space-inset-m2)',
  paddingRight: 'var(--epods--space-inset-m2)',
  paddingBottom: 'var(--epods--space-inset-m2)',
  width: 'var(--epods--landscapecard-content-width)',
  backgroundColor: 'var(--epods--color-bg)'
} as StyleObject;