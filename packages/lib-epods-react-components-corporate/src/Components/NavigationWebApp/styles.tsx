import { StyleObject } from "src/Themes";

// export const navigationLanguagesPanelStyles = (openSubmenu) => {
//   return {

//     '@media screen and (max-width: 768px)': {
//       display: 'block',
//       opacity: openSubmenu ? 1 : 0,
//       zIndex: 1001,
//       minWidth: '100%',
//     },

//     backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
//     position: 'relative',
//     padding: 'var(--epods--space-inset-xs)',
//     height: '64px',
//     width: openSubmenu ? '400px' : '0px',
//     display: 'none',
//   } as StyleObject;
// };

export const navigationPrimaryPanelStyles = (isMenuOpenOrExpanded) => {
  return {

    '@media screen and (max-width: 768px)': {
      display: (isMenuOpenOrExpanded) ? 'block' : 'none',
      zIndex: 1000,
      width: '100vw',
      position: 'fixed',
      left: 0,
    },

    backgroundColor: '#333a44',
    position: 'relative',
    height: '100%',
    width: (isMenuOpenOrExpanded)
      ? '400px'
      : '68px',
    transition: 'width 1s ease'
  } as StyleObject;
};

export const navigationSecondaryPanelStyles = (openSubmenu, isMobile) => {
  return {

    '@media screen and (max-width: 768px)': {
      zIndex: 1001,
      display: 'flex'
      // opacity: openSubmenu ? 1 : 0,
      // transition: 'opacity 1s ease',
    },

    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    position: 'relative',
    padding: 'var(--epods--space-inset-xs)',
    height: '100%',
    width: openSubmenu
      ? !isMobile
        ? '400px'
        : '100vh'
      : '0px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const openCloseSecondaryPanel = (value) => {
  return {
    flexGrow: 0,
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

// export const rightUtilitiesStyles = () => {
//   return {
//     display: 'none',

//     '@media screen and (max-width: 768px)': {
//       display: 'flex',
//       alignItems: 'center',
//       gap: 'var(--epods--space-inset-xs2)',
//     },
//   } as StyleObject;
// }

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
    borderBottom: '1px var(--epods--color-corporate-cool-grey-47) solid',

  },
}

// export const secondaryNavigationPanelUtilitiesStyles = {
//   display: ''
// } as StyleObject;

export const navigationUtilitiesMenuButton = (isActive) => {
  return {
    backgroundColor: isActive ? 'var(--epods--color-corporate-cool-grey-35)' : 'unset'
  } as StyleObject
}

export const navigationWrapper = {
  display: 'flex',
  height: '100vh',
  width: 'fit-content',
}




export const fadeIn = {
  opacity: 1,
  transition: 'opacity 0.3s ease-in',
}

export const fadeOut = {
  opacity: 0,
  transition: 'opacity 0.3s ease-out',
}

export const moveUp = {
  transform: 'translateY(50px)',
  transition: 'transform 0.6s ease-in',
}

export const moveRight = {
  transform: 'translateX(50px)',
  transition: 'transform 0.6s ease-in',
}

export const moveDown = {
  transform: 'translateY(-50px)',
  transition: 'transform 0.6s ease-in',
}

export const moveLeft = {
  transform: 'translateX(-50px)',
  transition: 'transform 0.6s ease-in',
}