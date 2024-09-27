import { StyleObject } from 'src/Themes';

export const preFooterContainerWrapper: StyleObject = {
  width: '100%',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  paddingTop: '48px',
  paddingRight: '0px',
  paddingBottom: '48px',
  paddingLeft: '0px',
  gap: '32px',
  '@media (max-width: 1200px)': {
    paddingTop: '48px',
    paddingRight: '48px',
    paddingBottom: '48px',
    paddingLeft: '48px',
  },
  '@media (max-width: 768px)': {
    paddingTop: '0px',
    paddingRight: '32px',
    paddingBottom: '32px',
    paddingLeft: '32px',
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
  fontSize: '20px',
  fontWeight: '600',
  lineHeight: '24px',
  color: 'white',
  paddingTop: '0px',
  paddingBottom: '0px',
  marginTop: '0px',
  marginBottom: '32px',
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
  fontSize: '20px',
  fontWeight: '600',
  lineHeight: '24px',
  color: 'white',
  paddingTop: '0px',
  paddingBottom: '0px',
  marginTop: '0px',
  marginBottom: '32px',
  '@media (max-width: 768px)': {
    paddingTop: '18px',
    paddingBottom: '18px',
    marginBottom: '0px',
  },
};

export const preFooterTextStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: '16px',
  fontWeight: '600',
  lineHeight: '24px',
  marginBottom: '12px',
  gap: '12px',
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
  fontSize: '14px',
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
  marginBottom: '32px',
  fontSize: '14px',
  lineHeight: '20px',
  gap: '16px',
  '@media (max-width: 768px)': {
    marginTop: '32px',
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
    paddingRight: '48px',
    paddingLeft: '48px',
    flexDirection: 'row',
  },
  '@media (max-width: 768px)': {
    paddingRight: '32px',
    paddingLeft: '32px',
    flexDirection: 'row',
  },
};

export const footerContent: StyleObject = {
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'left',
  width: '100%',
  paddingTop: '16px',
  paddingRight: '0px',
  paddingBottom: '16px',
  paddingLeft: '0px',
  maxWidth: '1200px',
  gap: '32px',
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
  fontSize: '12px',
  fontWeight: '600',
  lineHeight: '18px',
  color: 'var(--epods--color-corporate-cool-grey-78)',
  'visited': {color: 'var(--epods--color-corporate-cool-grey-78)'},
};
