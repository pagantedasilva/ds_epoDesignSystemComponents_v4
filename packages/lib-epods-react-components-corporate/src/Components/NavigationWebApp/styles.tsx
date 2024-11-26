import { StyleObject } from "src/Themes";

export const navigationWrapper = {
  display: 'flex',
  height: '100vh',
  width: 'fit-content',
}
  // ASIDE: (PRIMARY PANEL)
  // -----
  export const navigationUtilitiesAndPrimaryPanelWrapper = (isMenuOpenOrExpanded) => {
    return {

      '@media screen and (max-width: 768px)': {
        // display: (isMenuOpenOrExpanded) ? 'block' : 'none',
        zIndex: 1000,
        width: '100vw',
        // height: '100%',
        position: 'fixed',
        // position: 'relative',
        left: 0,
        visibility: (isMenuOpenOrExpanded) ? '1' : '0',
        opacity: (isMenuOpenOrExpanded) ? '1' : '0',
        transition: 'opacity 1s ease, visibility 1s ease'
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

    export const navTopUtilitiesStyles = {
      display: 'none',

      '@media screen and (max-width: 768px)': {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--epods--space-inset-xs2)',
        backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
        paddingTop: 'var(--epods--space-inset-m)',
        paddingBottom: 'var(--epods--space-inset-m)',
        paddingLeft: 'var(--epods--space-inset-m)',
        borderBottom: '1px var(--epods--color-corporate-cool-grey-47) solid',

      },
    }

      export const navigationUtilitiesMenuButtonStyles = (isActive) => {
        return {
          backgroundColor: isActive ? 'var(--epods--color-corporate-cool-grey-35) !important' : 'unset', 
        } as StyleObject
      }

    export const mainWrapperInPrimaryPanel = {
      padding: 'var(--epods--space-inset-s)'
    }

  // MAIN: (SECONDARY PANEL)
  // ----
  export const navigationUtilitiesAndSecondaryPanelWrapper = (value) => {
    return {
      flexGrow: 0,
      opacity: value ? 1 : 0,
      height: '100%',
      position: 'relative',
      // transition: 'opacity 1s ease'
    }  as StyleObject;
  }

    export const navigationSecondaryPanelWrapper = (openSubmenu, isMobile) => {
      return {
    
        '@media screen and (max-width: 768px)': {
          zIndex: 1001,
          transition: 'opacity 1s ease, visibility 1s ease'
        },
    
        backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
        padding: 'var(--epods--space-inset-s)',
        position: 'relative', 
        top: 0, 
        bottom: 0, 
        height: '100%',
        width: openSubmenu
          ? !isMobile
            ? '400px'
            : '100vw'
          : '0px',
        transition: 'width 1s ease',
      } as StyleObject;
    };





// ANIMATIONS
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
