export const sidebarDesktopStyles = () => {
  return {
    width: '280px',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  };
};

export const sidebarMobileStyles = () => {
  return {
    width: '280px',
    zIndex: 'var(--epods--zindex-drawer)',
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'block',
    },
  };
};

export const contentStyles = (showSideContent: boolean) => {
  return {
    maxWidth: 'min(820px, 100%)',
    '@media (max-width: 960px)': {
      maxWidth: 'none',
      ...(showSideContent && { display: 'none' }),
    },
  };
};

export const sideContentContainerStyles = (showSideContent: boolean) => {
  return {
    '@media (max-width: 960px)': {
      ...(!showSideContent && { display: 'none' }),
    },
  };
};

export const sideContentStyles = () => {
  return {
    maxWidth: 'calc(820px + 160px + 160px)',
  };
};

export const sideContentInnerStyles = () => {
  return {
    width: 'min(820px, 100%)',
  };
};
