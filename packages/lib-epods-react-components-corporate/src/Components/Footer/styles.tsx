import { StyleObject } from 'src/Themes';

export const preFooterContainerWrapper: StyleObject = {
  width: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  paddingTop: 'var(--epods--space-inset-xl)',
  paddingRight: '0px',
  paddingBottom: 'var(--epods--space-inset-xl)',
  paddingLeft: '0px',
  gap: 'var(--epods--space-inset-l)',
  '@media (max-width: 1200px)': {
    paddingTop: 'var(--epods--space-inset-xl)',
    paddingRight: 'var(--epods--space-inset-xl)',
    paddingBottom: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-xl)',
  },
  '@media (max-width: 768px)': {
    paddingTop: '0px',
    paddingRight: 'var(--epods--space-inset-l)',
    paddingBottom: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-l)',
  },
};

export const preFooterContainer: StyleObject = {
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '1200px',
  '@media (max-width: 768px)': {
    flexDirection: 'column',
  },
};

export const preFooterColumn: StyleObject = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column' as 'column',
  alignItems: 'start',
};

export const preFooterExpandableHeadingsStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-h3)',
  fontWeight: '600',
  lineHeight: 'var(--epods--line-height-p)',
  color: 'white',
  paddingTop: '0px',
  paddingBottom: '0px',
  marginTop: '0px',
  marginBottom: 'var(--epods--space-inset-l)',
  '@media (max-width: 768px)': {
    ':hover': { color: 'white' },
    ':visited': { color: 'white' },
    paddingTop: '18px',
    paddingBottom: '18px',
    marginBottom: '0px',
  },
};

export const preFooterLinkedHeadingsStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-h3)',
  fontWeight: '600',
  lineHeight: 'var(--epods--line-height-link)',
  color: 'white',
  paddingTop: '0px',
  paddingBottom: '0px',
  marginTop: '0px',
  marginBottom: 'var(--epods--space-inset-l)',
  '@media (max-width: 768px)': {
    paddingTop: '18px',
    paddingBottom: '18px',
    marginBottom: '0px',
  },
};

export const preFooterTextStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-link)',
  fontWeight: '600',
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
  '@media (max-width: 768px)': {
    display: isOpen ? 'flex' : 'none !important',
  },
});

export const preFooterSoMeIconsTextStyles: StyleObject = {
  fontSize: 'var(--epods--font-size-c5s)',
  fontWeight: '600',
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
  '@media (max-width: 768px)': {
    marginTop: 'var(--epods--space-inset-l)',
    marginBottom: '0px',
  },
};

export const hrStyle: StyleObject = {
  display: 'none !important',
  '@media (max-width: 768px)': {
    width: '100%',
    height: '1px',
    color: 'var(--epods--color-corporate-cool-grey-47)',
    display: 'block !important',
  },
};

export const expandableButtonStyle: StyleObject = {
  display: 'none !important',
  '@media (max-width: 768px)': {
    display: 'flex !important',
  },
};

export const footerContainer: StyleObject = {
  width: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  '@media (max-width: 1200px)': {
    paddingRight: 'var(--epods--space-inset-xl)',
    paddingLeft: 'var(--epods--space-inset-xl)',
    flexDirection: 'row',
  },
  '@media (max-width: 768px)': {
    paddingRight: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-l)',
    flexDirection: 'row',
  },
};

export const footerContent: StyleObject = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'left',
  width: '100%',
  paddingTop: 'var(--epods--space-inset-m)',
  paddingRight: '0px',
  paddingBottom: 'var(--epods--space-inset-m)',
  paddingLeft: '0px',
  maxWidth: '1200px',
  gap: 'var(--epods--space-inset-m2)',
  '@media (max-width: 768px)': {
    flexDirection: 'row',
    alignItems: 'center',
  },
  '@media (max-width: 425px)': {
    flexDirection: 'column',
    alignItems: 'start',
  },
};

export const footerRow: StyleObject = {
  whiteSpace: 'nowrap',
};

export const footerTextStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-c6)',
  fontWeight: '600',
  lineHeight: 'var(--epods--line-height-c6)',
  paddingRight: 'var(--epods--space-inset-xs2)',
  color: 'var(--epods--color-corporate-cool-grey-78)',
  'visited': {color: 'var(--epods--color-corporate-cool-grey-78)'},
};
