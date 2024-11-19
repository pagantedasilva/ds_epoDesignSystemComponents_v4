import { StyleObject } from "src/Themes";

export const navigationLanguagesPanelStyles = (openSubmenu) => {
  return {

    '@media screen and (max-width: 768px)': {
      display: 'block',
      opacity: openSubmenu ? 1 : 0,
      zIndex: 1001,
      minWidth: '100%',
    },

    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    position: 'relative',
    padding: 'var(--epods--space-inset-xs)',
    // height: '64px',
    height: '70px',
    width: openSubmenu ? '400px' : '0px',
    display: 'none',
  } as StyleObject;
};

export const navigationPrimaryPanelStyles = (isExpanded, openSubmenu) => {
  return {

    '@media screen and (max-width: 768px)': {
      display: isExpanded ? 'block' : 'none',
      opacity: !isExpanded ? 0 : openSubmenu.length > 0 ? 0 : 1,
      zIndex: 1000,
      width: '100vw',
      transition: 'opacity 1s ease',
      position: 'fixed',
      left: 0,
    },

    opacity: 1,
    backgroundColor: '#333a44',
    position: 'relative',
    height: '100%',
    width: isExpanded ? '400px' : '64px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const navigationSecondaryPanelStyles = (openSubmenu) => {
  return {

    '@media screen and (max-width: 768px)': {
      opacity: openSubmenu ? 1 : 0,
      zIndex: 1001,
      minWidth: '100%',
      transition: 'opacity 1s ease',
    },

    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    position: 'relative',
    padding: 'var(--epods--space-inset-xs)',
    height: '100%',
    width: openSubmenu ? '400px' : '0px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const openCloseSecondaryPanel = (value) => {
  return {
    flexGrow: 1,
    opacity: value ? 1 : 0,
    transition: 'opacity 1s ease'
  }
}

export const backButtonStyle = () => {
  return {
    // '@media (max-width: 991px)': {
    //   display: 'none',
    // },
    // display: 'block',
  } as StyleObject;
}

export const rightUtilitiesStyles = () => {
  return {
    display: 'none',

    '@media screen and (max-width: 768px)': {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--epods--space-inset-xs2)',
    },
  } as StyleObject;
}

export const navTopUtilitiesStyles = {
  display: 'none',

  '@media screen and (max-width: 768px)': {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--epods--space-inset-xs2)',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    paddingTop: '16px',
    paddingBottom: '16px',
    paddingLeft: '16px',
    
  },
}

export const secondaryNavigationPanelUtilitiesStyles = {
  display: ''
} as StyleObject;

export const columns = () => {
  return {
    display: 'flex',
    wrap: 'wrap',
    flex: '1 1 30%'

    
  } as StyleObject
}
