import { StyleObject } from 'src/Themes';
import { CorporateHeaderMDBreakpoint, insetFocusElementStyles } from '../../styles';

export const rootStyles: StyleObject = {
  position: 'relative',
  zIndex: 1,
  height: '36px',
  width: '36px',
};

export const activeStyles: StyleObject = {
  maxWidth: 'calc(100vw - 92px - var(--epods--corporateheader-root-x-padding) - var(--epods--corporateheader-root-x-padding))',
  right: '0',
  [CorporateHeaderMDBreakpoint]: {
    maxWidth: '454px',
  },
};

export const inactiveStyles: StyleObject = {
  visibility: 'hidden',
  maxWidth: '0',
  borderColor: 'transparent',
  right: '0',
};

export const inputWrapperStyles: StyleObject = {
  position: 'absolute',
  right: '0',
  width: 'calc(100vw - 92px - var(--epods--corporateheader-root-x-padding) - var(--epods--corporateheader-root-x-padding))',
  height: '100%',
  borderBottomLeftRadius: 'var(--epods--border-radius)',
  borderBottomRightRadius: 'var(--epods--border-radius)',
  borderTopRightRadius: 'var(--epods--border-radius)',
  borderTopLeftRadius: 'var(--epods--border-radius)',
  border: '1px solid var(--epods--color-corporate-cool-grey-87)',
  backgroundColor: 'var(--epods--corporateheader-root-background-color)',
  display: 'flex',
  transition: 'var(--epods-corporateheader-transition-time)',
  overflow: 'hidden',
};

export const inputStyles: StyleObject = {
  backgroundColor: 'transparent',
  paddingLeft: '12px',
  paddingRight: '40px',
  width: '100%',
  height: '100%',
  border: 'none',
  color: 'var(--epods--color-corporate-cool-grey-15)',
  fontFamily: 'var(--epods--font-base-regular)',
  fontSize: 'var(--epods--font-size-c5)',
  lineHeight: 'var(--epods--line-height-h1)',
  borderRadius: '4px',
  '::placeholder': {
    color: 'var(--epods--color-corporate-cool-grey-60)',
  },
  ...insetFocusElementStyles,
};

export const buttonStyles: StyleObject = {
  position: 'absolute',
  right: '1px',
  zIndex: 1,
  top: '50%',
  transform: 'translateY(-50%)',
};
