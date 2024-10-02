import { StyleObject } from 'src/Themes';

export const preFooterContainerWrapper: StyleObject = {
  width: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  gap: 'var(--epods--space-inset-l)',
  paddingTop: '0px',
  paddingRight: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-l)',
  paddingLeft: 'var(--epods--space-inset-m)',
  '@media (min-width: 768px)': {
    paddingRight: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-l)',
  },
  '@media (min-width: 1024px)': {
    paddingTop: 'var(--epods--space-inset-xl)',
    paddingRight: 'var(--epods--space-inset-xl)',
    paddingBottom: 'var(--epods--space-inset-xl)',
    paddingLeft: 'var(--epods--space-inset-xl)',
  },
};

export const preFooterContainer: StyleObject = {
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '1200px',
  flexDirection: 'column',
  '@media (min-width: 1024px)': {
    flexDirection: 'row',
    columnGap: '32px',
  },
};

export const preFooterColumn: StyleObject = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column' as 'column',
  alignItems: 'start',
};

const commonHeadingStyles = {
  whiteSpace: 'nowrap',
  fontSize: '20px',
  fontFamily: 'var(--epods--font-base-semibold)',
  color: 'white',
  paddingTop: '0px',
  paddingBottom: '0px',
  marginTop: '0px',
  marginBottom: 'var(--epods--space-inset-l)',
};

export const preFooterExpandableHeadingsStyles: StyleObject = {
  ...commonHeadingStyles,
  lineHeight: 'var(--epods--line-height-p)',
  '@media (max-width: 1023px)': {
    paddingTop: '18px',
    paddingBottom: '18px',
    marginBottom: '0px',
  },
};

export const preFooterLinkedHeadingsStyles: StyleObject = {
  ...commonHeadingStyles,
  lineHeight: 'var(--epods--line-height-link)',
  '@media (max-width: 1023px)': {
    paddingTop: '18px',
    paddingBottom: '18px',
    marginBottom: '0px',
  },
};

export const preFooterTextStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-link)',
  fontFamily: 'var(--epods--font-base-semibold)',
  lineHeight: 'var(--epods--line-height-link)',
  marginBottom: 'var(--epods--line-height-link)',
  gap: 'var(--epods--space-inset-s)',
  color: 'var(--epods--color-corporate-cool-grey-78)',
  ':hover': {
    color: 'var(--epods--color-corporate-cool-grey-78)',
  },
  ':visited': {
    color: 'var(--epods--color-corporate-cool-grey-78) !important',
  },
};

export const optionsColors: StyleObject = {
  color: 'var(--epods--color-corporate-cool-grey-78)',
  ':hover': {
    color: 'var(--epods--color-corporate-cool-grey-78)',
  },
  ':visited': {
    color: 'var(--epods--color-corporate-cool-grey-78)',
  },
};

export const preFooterExpandableSection = (isOpen: boolean): StyleObject => ({
  width: '100%',
  display: 'flex !important',
  flexDirection: 'column' as 'column',
  alignItems: 'start',
  '@media (max-width: 1023px)': {
    display: isOpen ? 'flex' : 'none !important',
  },
});

export const preFooterSoMeIconsTextStyles: StyleObject = {
  fontSize: 'var(--epods--font-size-c5s)',
  fontFamily: 'var(--epods--font-base-semibold)',
  lineHeight: '20px',
  color: 'var(--epods--color-corporate-cool-grey-78)',
  ':hover': {
    color: 'var(--epods--color-corporate-cool-grey-78)',
  },
  ':visited': {
    color: 'var(--epods--color-corporate-cool-grey-78)',
  },
};

export const socialMediaInfo: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'left',
  height: '40px',
  marginTop: '0px',
  marginBottom: 'var(--epods--space-inset-l)',
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
  gap: 'var(--epods--space-inset-m)',
  '@media (max-width: 1023px)': {
    marginTop: 'var(--epods--space-inset-l)',
    marginBottom: '0px',
  },
};

export const hrStyle: StyleObject = {
  display: 'none !important',
  '@media (max-width: 1023px)': {
    width: '100%',
    height: '1px',
    color: 'var(--epods--color-corporate-cool-grey-47)',
    display: 'block !important',
  },
};

export const expandableButtonStyle: StyleObject = {
  display: 'none !important',
  '@media (max-width: 1023px)': {
    display: 'flex !important',
  },
};

export const footerContainer: StyleObject = {
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
  paddingTop: 'var(--epods--space-inset-m)',
  paddingRight: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-m)',
  paddingLeft: 'var(--epods--space-inset-m)',
  '@media (min-width: 768px)': {
    paddingRight: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-l)',
  },
  '@media (min-width: 1024px)': {
    paddingRight: 'var(--epods--space-inset-xl)',
    paddingLeft: 'var(--epods--space-inset-xl)',
  },
};

export const footerContent: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  flexWrap: 'wrap',
  justifyContent: 'left',
  width: '100%',
  maxWidth: '1200px',
  gap: 'var(--epods--space-inset-m2)',
  '@media (min-width: 768px)': {
    gap: 'var(--epods--space-inset-l)',
    flexDirection: 'row',
    alignItems: 'start',
  },
};

export const footerRow: StyleObject = {
  whiteSpace: 'nowrap',
};

export const footerTextStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-c6)',
  fontFamily: 'var(--epods--font-base-semibold)',
  lineHeight: 'var(--epods--line-height-c6)',
  paddingRight: 'var(--epods--space-inset-xs2)',
  color: 'var(--epods--color-corporate-cool-grey-78)',
  ':visited': { color: 'var(--epods--color-corporate-cool-grey-78)' },
};
