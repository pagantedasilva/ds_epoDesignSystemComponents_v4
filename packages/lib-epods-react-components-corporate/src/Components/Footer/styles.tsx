import { StyleObject } from 'src/Themes';

export const preFooterColumnAlignment: StyleObject = {
  display: 'flex !important',
  alignItems: 'center !important',
  justifyContent: 'space-between',
  width: '100% !important',
  all: 'unset',
  cursor: 'pointer !important',
};

export const preFooterContainerWrapper: StyleObject = {
  width: '100%',
  backgroundColor: 'var(--epods--color-bg-footer-secondary)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
  gap: 'var(--epods--space-inset-l)',
  paddingTop: '0',
  paddingRight: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-l)',
  paddingLeft: 'var(--epods--space-inset-m)',
  '@media (min-width: 768px)': {
    paddingRight: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-l)',
  },
  '@media (min-width: 992px)': {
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
  '@media (min-width: 992px)': {
    flexDirection: 'row',
    columnGap: 'var(--epods--space-inset-m2)',
  },
};

export const preFooterColumn: StyleObject = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'start',
  '@media (min-width: 992px)': {
    rowGap: 'var(--epods--space-inset-l)',
  },
};

export const commonHeadingStyles = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-h4)',
  fontFamily: 'var(--epods--font-base-semibold)',
  color: 'var(--epods--color-text-footer-white) !important',
  width: '100%',
  ':hover': {
    color: 'var(--epods--color-text-hover-footer-grey) !important',
  },
  ':visited': {
    color: 'var(--epods--color-text-footer-grey) !important',
  },
};

export const preFooterExpandableHeadingsStyles: StyleObject = {
  ...commonHeadingStyles,
  paddingTop: 'var(--epods--line-height-tiny)',
  paddingBottom: 'var(--epods--line-height-tiny)',
  '@media (min-width: 992px)': {
    lineHeight: 'var(--epods--line-height-h4)',
    paddingTop: '0',
    paddingBottom: '0',
  },
};

export const preFooterLinkedHeadingsStyles: StyleObject = {
  ...commonHeadingStyles,
  paddingTop: 'var(--epods--line-height-tiny)',
  paddingBottom: 'var(--epods--line-height-tiny)',
  '@media (min-width: 992px)': {
    lineHeight: 'var(--epods--line-height-h4)',
    paddingTop: '0',
    paddingBottom: '0',
  },
};

export const expandableColumnItemStyles: StyleObject = {
  whiteSpace: 'nowrap',
  fontSize: 'var(--epods--font-size-link)',
  fontFamily: 'var(--epods--font-base-semibold) !important',
  lineHeight: 'var(--epods--line-height-link)',
  color: 'var(--epods--color-text-footer-grey) !important',
  width: '100%',
  ':hover': {
    color: 'var(--epods--color-text-hover-footer-white) !important',
  },
  ':visited': {
    color: 'var(--epods--color-text-footer-grey) !important',
  },
};

export const preFooterExpandableSection = (isOpen: boolean): StyleObject => ({
  width: '100%',
  display: isOpen ? 'flex' : 'none !important',
  flexDirection: 'column',
  alignItems: 'start',
  gap: 'var(--epods--space-inset-s)',
  marginBottom: 'var(--epods--margin-bottom-c6)',
  '@media (min-width: 992px)': {
    display: 'flex !important',
    gap: 'var(--epods--space-inset-s)',
    marginBottom: '0',
  },
});

export const preFooterSoMeColumnItemStyles: StyleObject = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  flexWrap: 'wrap',
};

export const preFooterSoMeIconsTextStyles: StyleObject = {
  fontSize: 'var(--epods--font-size-c5s)',
  fontFamily: 'var(--epods--font-base-semibold)',
  lineHeight: 'var(--epods--line-height-h6)',
  color: 'var(--epods--color-text-footer-grey) !important',
  ':hover': {
    color: 'var(--epods--color-text-hover-footer-white) !important',
  },
  ':visited': {
    color: 'var(--epods--color-text-footer-grey)',
  },
};

export const socialMediaIconSize: StyleObject = {
  height: '40px',
  minWidth: '40px',
  borderRadius: '4px',
  overflow: 'hidden',
};

export const soMeCombosColumnLayoutStyles: StyleObject = {
  ...preFooterColumn,
  '@media (max-width: 991px)': {
    rowGap: 'var(--epods--space-inset-l) !important',
    marginTop: 'var(--epods--margin-bottom-link)',
    marginBottom: '0',
  },
};

export const socialMediaInfo: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'left',
  height: '40px',
  marginTop: '0',
  marginBottom: '0',
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
  gap: 'var(--epods--space-inset-m)',
};

export const hrStyle: StyleObject = {
  display: 'block !important',
  width: '100%',
  height: '1px !important',
  border: '0.1px solid var(--epods--color-border-footer) !important',
  margin: '0',
  '@media (min-width: 992px)': {
    display: 'none !important',
  },
};

export const expandableButtonStyle: StyleObject = {
  display: 'none !important',
  '@media (max-width: 991px)': {
    display: 'flex !important',
  },
};

export const footerContainer: StyleObject = {
  display: 'flex',
  justifyContent: 'center',
  width: '100%',
  backgroundColor: 'var(--epods--color-bg-footer)',
  paddingTop: 'var(--epods--space-inset-m)',
  paddingRight: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-m)',
  paddingLeft: 'var(--epods--space-inset-m)',
  '@media (min-width: 768px)': {
    paddingRight: 'var(--epods--space-inset-l)',
    paddingLeft: 'var(--epods--space-inset-l)',
  },
  '@media (min-width: 992px)': {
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
  color: 'var(--epods--color-text-footer-white) !important',
  ':hover': {
    color: 'var(--epods--color-text-hover-footer-grey) !important',
  },
  ':visited': {
    color: 'var(--epods--color-text-footer-white)',
  },
};
