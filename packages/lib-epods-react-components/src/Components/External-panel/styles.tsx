export const baseAccordeonStyle = {};

export const panelPanelConatinerStyles = {
  style: {
    marginLeft: '0',
    border: 'none',
  },
};

export const externalPanelPanelContainerStyles = (sizeDefinition: string) => {
  return {
    marginLeft: '0',
    border: 'none',
    boxShadow: 'var(--epods--box-shadow-second-bottom)',
    backgroundColor: 'var(--epods--color-bg-second-elevation)',
    width: sizeDefinition,
  };
};
export const externalPanelPanelContainerCoverStyles = (sizeDefinition: string) => {
  return {
    position: 'absolute',
    zIndex: 'var(--epods--zindex-tooltip)',
    marginLeft: '0',
    border: 'none',
    boxShadow: 'var(--epods--box-shadow-forth-bottom)',
    backgroundColor: 'var(--epods--color-bg-second-elevation)',
    width: sizeDefinition,
  };
};

export const externalPanelContentStyles = (props: any) => {
  return {
    style: {
      backgroundColor: 'var(--epods--color-bg-second-elevation)',
      color: 'var(--epods--color-text-primary)',
      fontFamily: 'var(--epods--font-base)',
      fontSize: 'var(--epods--font-size-p)',
      paddingTop: props.expanded ? 'var(--epods--space-inset-m)' : '0',
      paddingright: props.expanded ? 'var(--epods--space-inset-m)' : '0',
      paddingBottom: props.expanded ? 'var(--epods--space-inset-m)' : '0',
      paddingLeft: props.expanded ? 'var(--epods--space-inset-m)' : '0',
      transitionDuration: '0s',
      display: props.expanded ? 'block' : 'none',
      border: '1px solid var(--epods--color-border-light)',
      /* borderTopWidth: '1px',
			borderRightWidth: '1px',
			borderBottomWidth: '1px',
			borderLeftWidth: '1px',
			borderStyle: 'solid',
			borderTopColor: 'var(--epods--color-border-light)',
			borderRightColor: 'var(--epods--color-border-light)',
			borderBottomColor: 'var(--epods--color-border-light)',
			borderLeftColor: 'var(--epods--color-border-light)', */
      borderRadius: 'var(--epods--border-radius)',
    },
  };
};
