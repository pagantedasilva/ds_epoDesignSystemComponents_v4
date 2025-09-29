import { StyleObject } from 'src/Themes';
import { CorporateHeaderMDBreakpoint } from '../../styles';
import { focusRingInset } from '../../../../Themes/base/focusRing';

type SearchStyles = {
  rootStyles: StyleObject;
  inputWrapperStyles: StyleObject;
  inputStyles: StyleObject;
  buttonStyles?: StyleObject;
  searchButtonStyling?: StyleObject;
  activeStyles?: StyleObject;
  inactiveStyles?: StyleObject;
};

// ===== base =====

const baseInputStyles: StyleObject = {
  backgroundColor: 'transparent',
  width: '100%',
  height: '100%',
  border: 'none',
  color: 'var(--epods--color-corporate-cool-grey-15)',
  fontFamily: 'var(--epods--font-base-regular)',
  fontSize: 'var(--epods--font-size-c5)',
  lineHeight: 'var(--epods--line-height-h1)',
  '::placeholder': {
    color: 'var(--epods--color-corporate-cool-grey-60)',
  },
  ':focus': {
    ...focusRingInset,
  },
};

// ===== overlay =====

const overlay: SearchStyles = {
  rootStyles: {
    position: 'relative',
    zIndex: 1,
    height: '36px',
    width: '36px',
  },

  buttonStyles: {
    position: 'absolute',
    right: '1px',
    zIndex: 1,
    top: '50%',
    transform: 'translateY(-50%)',
  },

  searchButtonStyling: {
    borderTopRightRadius: 'var(--epods--corporateheader-search-border-radius)',
    borderBottomRightRadius: 'var(--epods--corporateheader-search-border-radius)',
    ':hover': {
      borderTopRightRadius: 'var(--epods--corporateheader-search-border-radius)',
      borderBottomRightRadius: 'var(--epods--corporateheader-search-border-radius)',
    },
  },

  activeStyles: {
    maxWidth:
      'calc(100vw - 92px - var(--epods--corporateheader-root-x-padding) - var(--epods--corporateheader-root-x-padding))',
    right: '0',
    [CorporateHeaderMDBreakpoint]: {
      maxWidth: '454px',
    },
  },

  inactiveStyles: {
    visibility: 'hidden',
    maxWidth: '0',
    borderColor: 'transparent',
    right: '0',
  },

  inputWrapperStyles: {
    position: 'absolute',
    right: '0',
    width:
      'calc(100vw - 92px - var(--epods--corporateheader-root-x-padding) - var(--epods--corporateheader-root-x-padding))',
    height: '100%',
    borderRadius: 'var(--epods--corporateheader-search-border-radius)',
    border: '1px solid var(--epods--color-corporate-cool-grey-87)',
    backgroundColor: 'var(--epods--corporateheader-root-background-color)',
    display: 'flex',
    overflow: 'hidden',
    transition: 'max-width 0.3s ease, opacity 0.3s ease, border-color 0.3s ease',
  },

  inputStyles: {
    ...baseInputStyles,
    paddingLeft: 'var(--epods--space-inset-s)',
    paddingRight: '40px',
    borderBottomRightRadius: 'var(--epods--corporateheader-search-border-radius)',
    borderTopRightRadius: 'var(--epods--corporateheader-search-border-radius)',
  },
};

// ===== inline =====

const inline: SearchStyles = {
  rootStyles: {
    position: 'relative',
    zIndex: 1,
    width: '100%',
    paddingTop: '16px',
    paddingBottom: '16px',
  },

  inputWrapperStyles: {
    width: '100%',
    height: '48px',
    borderRadius: 'var(--epods--space-inset-xxs)',
    border: '1px solid var(--epods--color-corporate-cool-grey-87)',
    backgroundColor: 'var(--epods--corporateheader-root-background-color)',
    display: 'flex',
    overflow: 'hidden',
  },

  inputStyles: {
    ...baseInputStyles,
    paddingLeft: 'var(--epods--space-inset-s)',
    paddingRight: 'var(--epods--space-inset-s)',
    borderBottomRightRadius: 0,
    borderTopRightRadius: 0,
  },
};

// ===== export =====

export const styles = {
  overlay,
  inline,
};
