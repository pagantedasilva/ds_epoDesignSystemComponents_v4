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
    columnGap: 'var(--epods--space-inset-l)',
  },
};

export const preFooterColumn: StyleObject = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'start',
  '@media (min-width: 1024px)': {
    rowGap: 'var(--epods--space-inset-l)',
  },
};

const commonHeadingStyles = {
  whiteSpace: 'nowrap',
  fontSize: '20px',
  lineHeight: '36px',
  fontFamily: 'var(--epods--font-base-semibold)',
  color: 'var(--epods--color-corporate-neutral-white)',
  paddingTop: '18px',
  paddingBottom: '18px',
  '@media (min-width: 1024px)': {
    lineHeight: '24px',
    paddingTop: '0',
    paddingBottom: '0',
  },
};

export const preFooterExpandableHeadingsStyles: StyleObject = {
  ...commonHeadingStyles,
};

export const preFooterLinkedHeadingsStyles: StyleObject = {
  ...commonHeadingStyles,
};

export const expandableColumnItemStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-link)',
  fontFamily: 'var(--epods--font-base-semibold) !important',
  lineHeight: 'var(--epods--line-height-link)',
  color: 'var(--epods--color-corporate-cool-grey-78) !important',
  ':hover': {
    color: 'var(--epods--color-corporate-cool-grey-78) !important',
  },
  ':visited': {
    color: 'var(--epods--color-corporate-cool-grey-78) !important',
  },
};

export const preFooterExpandableSection = (isOpen: boolean): StyleObject => ({
  width: '100%',
  display: isOpen ? 'flex' : 'none !important',
  flexDirection: 'column',
  alignItems: 'start',
  gap: 'var(--epods--space-inset-s)',
  marginBottom: '18px',
  '@media (min-width: 1024px)': {
    display: 'flex !important',
    gap: 'var(--epods--space-inset-s)',
    marginBottom: '0',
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
  marginBottom: '0',
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
  gap: 'var(--epods--space-inset-m)',
  '@media (max-width: 1023px)': {
    marginTop: 'var(--epods--space-inset-l)',
    marginBottom: '0px',
  },
};

export const hrStyle: StyleObject = {
  display: 'block !important',
  width: '100%',
  height: '1px',
  color: 'var(--epods--color-corporate-cool-grey-47)',
  marginTop: '0',
  marginRight: '0',
  marginBottom: '0',
  marginLeft: '0',
  '@media (min-width: 1024px)': {
    display: 'none !important',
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
