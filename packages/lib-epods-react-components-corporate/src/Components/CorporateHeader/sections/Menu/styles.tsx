import { StyleObject } from 'src/Themes';
import { CorporateHeaderXLBreakpoint, CorporateHeaderMDBreakpoint, CorporateHeaderLGBreakpoint } from '../../styles';

const rootXLStyles: StyleObject = {
  top: 'unset',
  zIndex: '-2',
  backgroundColor: 'var(--epods--corporateheader-menu-background-color-xl)',
  paddingTop: '64px',
  paddingBottom: '64px',
};

export const rootStyles: StyleObject = {
  position: 'absolute',
  backgroundColor: 'var(--epods--corporateheader-menu-background-color)',
  width: '100%',
  transition: 'transform var(--epods-corporateheader-transition-time)',
  top: 'calc(100% - var(--epods--corporateheader-root-border-bottom-bar-height))',
  right: '0',
  zIndex: '2',
};

export const closedRootStyles: StyleObject = {
  overflow: 'hidden',
  transform: 'translateX(100%)',
  [CorporateHeaderXLBreakpoint]: {
    bottom: '0',
    transform: 'translateX(0)',
    ...rootXLStyles,
  },
};
export const openedRootStyles: StyleObject = {
  transform: 'translateX(0)',
  [CorporateHeaderXLBreakpoint]: {
    bottom: '0',
    transform: 'translateY(100%)',
    ...rootXLStyles,
  },
};

export const contentWrapperStyles: StyleObject = {
  position: 'relative',
  width: '100%',
  height: '100%',
  [CorporateHeaderXLBreakpoint]: {
    maxWidth: 'var(--epods--corporateheader-menu-content-maxwidth)',
    marginRight: 'auto',
    marginLeft: 'auto',
  },
};

export const menuCommonStyles: StyleObject = {
  [CorporateHeaderXLBreakpoint]: {},
};

export const showMenuStyles: StyleObject = {
  display: 'block',
  [CorporateHeaderXLBreakpoint]: {},
};

export const showMenu1Styles: StyleObject = {
  display: 'block',
  [CorporateHeaderXLBreakpoint]: {
    display: 'none',
  },
};

export const showMenu3Styles: StyleObject = {
  display: 'block',
  [CorporateHeaderXLBreakpoint]: {
    display: 'none',
  },
};

export const hideMenuStyles: StyleObject = {
  display: 'none',
  [CorporateHeaderXLBreakpoint]: {
    display: 'block',
  },
};

export const hideMenu1Styles: StyleObject = {
  display: 'none',
};

export const hideMenu3Styles: StyleObject = {
  display: 'none',
};

export const level2ChildrenWrapperStyles: StyleObject = {
  [CorporateHeaderXLBreakpoint]: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 'var(--epods--space-inset-m2)',
    maxWidth: 'var(--epods--corporateheader-root-maxwidth)',
    marginRight: 'auto',
    marginLeft: 'auto',
  },
};

export const level2LeftStyles: StyleObject = {
  display: 'none',
  [CorporateHeaderXLBreakpoint]: {
    display: 'block',
    gridColumn: '1 / span 1',
  },
};

export const level2RightStyles: StyleObject = {
  display: 'none',
  [CorporateHeaderXLBreakpoint]: {
    display: 'block',
    gridColumn: '3 / span 1',
  },
};

export const level2ChildrenListStyles: StyleObject = {
  [CorporateHeaderXLBreakpoint]: {
    gridColumn: '2 / span 1',
  },
};

export const closeButtonXLStyles: StyleObject = {
  display: 'none',
  [CorporateHeaderXLBreakpoint]: {
    display: 'block',
    position: 'absolute',
    top: '0',
    right: '0',
    transform: 'translateX(100%) translateY(calc(-100% - 12px))',
  },
};
