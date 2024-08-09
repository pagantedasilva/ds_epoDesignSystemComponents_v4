import { styled } from 'baseui';
import { StyleObject } from 'styletron-react';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps, TSize } from './types';

export const tabsSizes = {
  large: {
    fontSize: 'var(--epods--tabs-large-font-size)',
    lineHeight: 'var(--epods--tabs-large-line-height)',
  },
  default: {
    fontSize: 'var(--epods--tabs-default-font-size)',
    lineHeight: 'var(--epods--tabs-default-line-height)',
  },
  compact: {
    fontSize: 'var(--epods--tabs-compact-font-size)',
    lineHeight: 'var(--epods--tabs-compact-line-height)',
  },
  mini: {
    fontSize: 'var(--epods--tabs-mini-font-size)',
    lineHeight: 'var(--epods--tabs-mini-line-height)',
  },
};

export const tabWrapperStyles = ({ arrows }: IDummyProps): StyleObject => ({
  position: 'relative',
  marginLeft: arrows ? '1px' : '',
});

export const isPresetTabsSize = (size: TSize) => size && ['large', 'default', 'compact', 'mini'].includes(size);

export const tabRootStyles = (reverse: boolean, orientation: string, size: TSize): StyleObject => ({
  flexDirection: reverse ? (orientation === 'horizontal' ? 'column-reverse' : 'row-reverse') : 'inherit',
  display: !reverse && orientation !== 'vertical' ? 'block' : 'flex',
  fontFamily: 'var(--epods--font-base)',
});

export const tabHighlightStyles = ({ orientation, reverse, noUnderline }: IDummyProps): StyleObject => {
  const borderRadius = getBorderRadius(orientation?.toString() || '', !!reverse);

  return {
    backgroundColor: 'transparent',
    transitionDuration: '0 !important',
    position: 'absolute',
    left: reverse && orientation === 'vertical' ? '0px' : 'inherit',
    top: reverse && orientation !== 'vertical' ? '-3px' : 'inherit',
    ':after': {
      content: '""',
      display: 'block',
      maxHeight: '25px',
      height: orientation === 'vertical' ? '100%' : '2px',
      borderRadius,
      minWidth: orientation === 'vertical' ? '2px' : '20px',
      maxWidth: 'var(--epods--tab-under-width)',
      width: orientation === 'vertical' ? '2px' : '100%',
      position: 'absolute',
      backgroundColor: noUnderline ? 'transparent' : 'var(--epods--color-bg-primary)',
      ...marginSize('0', 'auto', '0', 'auto'),
      left: orientation === 'vertical' ? (reverse ? '1px' : 'calc(100% - 1px)') : '50%',
      transform: 'translate(-50%, 50%)',
      bottom: orientation === 'vertical' ? '50%' : '1px',
    },
  };
};

const getBorderRadius = (orientation: string, reverse: boolean): string => {
  if (orientation === 'vertical') {
    return reverse
      ? '0 var(--epods--border-radius) var(--epods--border-radius) 0'
      : 'var(--epods--border-radius) 0 0 var(--epods--border-radius)';
  } else {
    return reverse
      ? '0 0 var(--epods--border-radius) var(--epods--border-radius)'
      : 'var(--epods--border-radius) var(--epods--border-radius) 0 0';
  }
};

export const tabBorderStyles = ({ noUnderline, orientation, fitTabs }: IDummyProps): StyleObject => ({
  opacity: noUnderline ? 0 : 1,
  height: orientation === 'vertical' && !fitTabs ? 'inherit' : orientation !== 'vertical' && fitTabs ? '0px' : '1px',
  width: orientation === 'vertical' ? '1px' : 'inherit',
});

export const tabListStyles = (
  { arrows, headerColor, fitTabs }: IDummyProps,
  showArrows: { left: boolean; right: boolean }
): StyleObject => {
  const baseStyles = {
    ...marginSize('0', arrows && showArrows.right ? '40px' : '0px', '0', arrows && showArrows.left ? '40px' : '0px'),
    ...paddingSize('0', '0', '0', '0'),
    overflow: 'hidden',
    justifyContent: 'flex-start',
    display: fitTabs ? 'inline-flex' : 'flex',
    borderBottom: fitTabs ? '1px solid rgb(226, 226, 226)' : 'inherit',
  };

  return headerColor ? { ...baseStyles, backgroundColor: 'var(--epods--color-bg-heading)' } : baseStyles;
};

export const IconContainerF = (props: any, pos: string) => {
  const posX = pos === 'left' ? { left: '0' } : { right: '0' };
  const posY = props.reverse ? { bottom: '0' } : { top: '0' };

  return styled('div', () => ({
    position: 'absolute',
    width: '40px',
    height: 'calc(var(--epods--line-height-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
    paddingTop: '0',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    zIndex: 9,
    ...posX,
    ...posY,
  }));
};

// TODO: To discuss with UX. Not considering different backgrounds behind the tabs.
/* const getGradientBackground = (direction: string): string => {
  switch (direction) {
    case 'left':
      return 'linear-gradient(to left, inherit 70%, transparent 100%)';
    case 'right':
      return 'linear-gradient(to right, inherit 70%, transparent 100%)';
    default:
      return 'inherit';
  }
}; */

export const iconContainerButton = (direction: string): StyleObject => ({
  display: 'block',
  cursor: 'pointer',
  borderWidth: '0',
  height: 'calc(var(--epods--line-height-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
  width: '100%',
  paddingLeft: '4px',
  fontSize: '30px',
  backgroundColor: 'transparent', // getGradientBackground(direction), // TODO
  position: 'relative',
  zIndex: '10',
  top: '2px',
  left: '0',
});
