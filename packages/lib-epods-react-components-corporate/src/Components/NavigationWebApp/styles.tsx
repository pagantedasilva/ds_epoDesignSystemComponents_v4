import { StyleObject } from "src/Themes";

export const navigationPrimaryPanelStyles = (overlay, isExpanded, openSubmenu) => {
  console.log('En navigatgionPrimaryPanelStyles');
  console.log({overlay}, {isExpanded}, openSubmenu.length);
  return {

    '@media (max-width: 991px)': {
      opacity: !isExpanded ? 0 : openSubmenu.length > 0 ? 0 : 1,
      zIndex: 1000,
      width: '100vw',
      transition: 'opacity 1s ease',
      position:'fixed',
      left: 0 ,
    },

    opacity: 1,
    backgroundColor: '#333a44',
    position: overlay ? 'absolute' : 'relative',
    padding: 'var(--epods--space-inset-xs)',
    height: '100%',
    width: isExpanded ? '400px' : '64px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const navigationSecondaryPanelStyles = (overlay, openSubmenu) => {
  return {

    '@media (max-width: 991px)': {
      opacity: openSubmenu ? 1 : 0,
      zIndex: 1001,
      minWidth: '100%', 
      transition: 'opacity 1s ease',
    },

    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    position: overlay ? 'absolute' : 'relative',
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