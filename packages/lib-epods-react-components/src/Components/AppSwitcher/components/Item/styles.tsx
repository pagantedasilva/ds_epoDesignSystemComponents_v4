import { StyleObject } from 'styletron-react';

export const wrapper = (): StyleObject => {
  return {
    display: 'flex',
    boxSizing: 'border-box',
    transform:
      'translate3d(var(--translate-x, 0), var(--translate-y, 0), 0) scaleX(var(--scale-x, 1)) scaleY(var(--scale-y, 1))',
    transformOrigin: '0 0',
    touchAction: 'manipulation',
    ':has(.epods-switcher-wrapper > a:focus)': {
      zIndex: 'var(--epods--zindex-switcher-card-expanded)',
    },
    ':has(.epods-switcher-wrapper > a:hover)': {
      zIndex: 'var(--epods--zindex-switcher-card-expanded)',
    },
  };
};

export const itemWrapperStyles = ({ wrapperStyle, transition, transform, index, color }): React.CSSProperties => ({
  ...wrapperStyle,
  transition: [transition, wrapperStyle?.transition].filter(Boolean).join(', '),
  maxHeight: 'var(--epods--app-switcher-height)',
  maxWidth: 'var(--epods--app-switcher-width)',
  '--translate-x': transform ? `${Math.round(transform.x)}px` : undefined,
  '--translate-y': transform ? `${Math.round(transform.y)}px` : undefined,
  '--scale-x': transform?.scaleX ? `${transform.scaleX}` : undefined,
  '--scale-y': transform?.scaleY ? `${transform.scaleY}` : undefined,
  '--index': index,
  '--color': color,
});

export const itemStyle = (dragOverlay: boolean): StyleObject => {
  return {
    '-webkit-tap-highlight-color': 'transparent',
    alignItems: 'center',
    backgroundColor: 'var(--epods--color-bg)',
    borderRadius: 'var(--epods--border-radius)',
    boxShadow: dragOverlay ? '0 0 0px 2.01px var(--epods--color-bg-primary) inset !important' : 'none',
    boxSizing: 'border-box',
    color: '#333',
    cursor: dragOverlay ? 'grabbing' : 'pointer',
    display: 'flex',
    flexGrow: 1,
    fontSize: 'var(--epods--app-switcher-font-size)',
    fontWeight: '600',
    listStyle: 'none',
    outline: dragOverlay ? '2.01px solid transparent !important' : 'none',
    outlineOffset: 0,
    position: 'relative',
    transform: 'scale(var(--scale, 1))',
    transformOrigin: '50% 50%',
    transition: 'box-shadow 200ms cubic-bezier(0.18, 0.67, 0.6, 1.22)',
    whiteSpace: 'nowrap',
    zIndex: dragOverlay ? 'var(--epods--zindex-switcher-card-dragging)' : 1,
  };
};

export const itemDragging = (dragging: boolean) => {
  return dragging
    ? {
        opacity: '1',
        backgroundColor: 'var(--epods--color-bluegrey-100)',
        zIndex: 0,
        ':focus': {
          boxShadow:
            '0 0px 4px 1px var(--epods--color-bluegrey-100), 0 0 0 calc(1px / var(--scale-x, 1)) rgba(63, 63, 68, 0.05), 0 1px calc(3px / var(--scale-x, 1)) 0 rgba(34, 33, 81, 0.15)',
        },
      }
    : {};
};

export const remove = () => {
  return {
    visibility: 'hidden',
  };
};
export const actions = () => {
  return {
    display: 'flex',
    alignSelf: 'flex-start',
    marginTop: '-12px',
    marginLeft: 'auto',
    marginBottom: '-15px',
    marginRight: '-10px',
  };
};
