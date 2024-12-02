import { StyleObject } from '../../Themes';

export const navigationWrapper = {
  display: 'flex',
  width: 'fit-content',
  position: 'relative',
  '@media screen and (max-width: 768px)': {
    position: 'fixed',
    flexDirection: 'column',
    width: '100%',
  },
} as StyleObject;

// ASIDE: (PRIMARY PANEL)
// -----
export const navigationUtilitiesAndPrimaryPanelWrapper = (isMenuOpenOrExpanded) => {
  return {
    '@media screen and (max-width: 768px)': {
      zIndex: 1000,
      width: '100%',
      position: 'fixed',
      left: 0,
      visibility: isMenuOpenOrExpanded ? '1' : '0',
      opacity: isMenuOpenOrExpanded ? '1' : '0',
    },

    backgroundColor: '#333a44',
    position: 'relative',
    height: '100%',
    width: isMenuOpenOrExpanded ? '400px' : '64px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const navTopUtilitiesStyles = {
  display: 'none',

  '@media screen and (max-width: 768px)': {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    gap: 'var(--epods--space-inset-xs2)',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    paddingTop: 'var(--epods--space-inset-m)',
    paddingBottom: 'var(--epods--space-inset-m)',
    paddingLeft: 'var(--epods--space-inset-m)',
    borderBottom: '1px var(--epods--color-corporate-cool-grey-47) solid',
  },
};

export const navigationUtilitiesMenuButtonStyles = (isActive) => {
  return {
    backgroundColor: isActive ? 'var(--epods--color-corporate-cool-grey-35) !important' : 'unset',
  } as StyleObject;
};

export const mainWrapperInPrimaryPanel = {
  '@media screen and (max-width: 768px)': {
    width: '100%',
  },
  top: '68px', // Header height
  position: 'sticky',
  padding: 'var(--epods--space-inset-xs2)',
} as StyleObject;

export const mainWrapperInSecondaryPanel = {
  '@media screen and (max-width: 768px)': {
    width: '100%',
  },
  top: '68px', // Header height
  position: 'sticky',
} as StyleObject;

// MAIN: (SECONDARY PANEL)
// ----
export const navigationUtilitiesAndSecondaryPanelWrapper = (openSubmenu) => {
  return {
    '@media screen and (max-width: 768px)': {
      zIndex: 1001,
      transition: 'opacity 1s ease, visibility 1s ease',
      width: openSubmenu ? '100%' : '0px',
      left: '0',
    },

    display: openSubmenu ? 'block' : 'none',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    position: 'absolute',
    top: 0,
    left: '100%',
    height: '100%',
    width: openSubmenu ? '400px' : '0px',
  } as StyleObject;
};
