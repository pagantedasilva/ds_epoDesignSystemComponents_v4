import { SIZE } from './src/types';

export const labelIconStyles = () => {
  return {
    flexShrink: 0,
    marginRight: 'var(--epods--space-inset-s)',
    display: 'flex',
    alignItems: 'center',
  };
};

export const labelContentStyles = () => {
  return {
    flex: '1 1 auto',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  };
};

export const labelSubmenuIconStyles = () => {
  return {
    flexShrink: 0,
    marginLeft: 'var(--epods--space-inset-s)',
    display: 'flex',
    alignItems: 'center',
  };
};

export const ContextMenuStyle = (size: SIZE) => ({
  fontSize: ContextMenuFontSize[size],
  padding: `var(--epods--contextmenu-padding)`,
});

export const ContextMenuFontSize = {
  mini: 'var(--epods--contextmenu-mini-font-size)',
  compact: 'var(--epods--contextmenu-compact-font-size)',
  large: 'var(--epods--contextmenu-large-font-size)',
  default: 'var(--epods--contextmenu-default-font-size)',
};
