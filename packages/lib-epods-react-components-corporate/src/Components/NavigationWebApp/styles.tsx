import { StyleObject } from "src/Themes";

export const navigationPanelRootStyles = (theme, overlay, isExpanded) => {
    return {
      position: overlay ? 'absolute' : 'relative',
      backgroundColor: theme == 'secondary' ? 'var(--epods--color-corporate-cool-grey-29)' : '#333a44',
      padding: 'var(--epods--space-inset-xs)',
      height: '100%',
      width: isExpanded ? '400px' : '64px',
      transition: 'width 1s ease',
    } as StyleObject;
  };