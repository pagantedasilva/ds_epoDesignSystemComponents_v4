import { StyleObject } from '../../../../Themes';

export const rootStyles: StyleObject = {
  position: 'relative',
  zIndex: 1,
  height: '36px',
  width: '36px',
};

export const activeStyles: StyleObject = {
  maxWidth: '228px',
  right: '0',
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
  width: '228px',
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
  ':focus-within': {
    outline: 'none',
    boxShadow: 'inset 0 0 0 2px #00D3FF66, inset #00D3FF66 0 0 0 4px',
  },
};

export const buttonStyles: StyleObject = {
  position: 'absolute',
  right: '1px',
  zIndex: 1,
  top: '50%',
  transform: 'translateY(-50%)',
  width: '100%',
  height: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};
