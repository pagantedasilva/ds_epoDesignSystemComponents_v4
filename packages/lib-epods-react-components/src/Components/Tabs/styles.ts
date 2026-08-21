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

export const tabRootStyles = (reverse: boolean, orientation?: string): StyleObject => {
  const getFlexDirection = () => {
    if (reverse) {
      return orientation === 'horizontal' ? 'column-reverse' : 'row-reverse';
    }

    return 'inherit';
  };

  return {
    flexDirection: getFlexDirection(),
    display: !reverse && orientation !== 'vertical' ? 'block' : 'flex',
    fontFamily: 'var(--epods--font-base)',
  };
};

export const tabHighlightStyles = ({ orientation, reverse, noUnderline, tabsAlignment }: IDummyProps): StyleObject => {
  const borderRadius = getBorderRadius(orientation?.toString() || '', !!reverse);

  const isVertical = orientation === 'vertical';
  const isLeftAligned = tabsAlignment === 'left';

  const getLeftAlignment = () => {
    if (isVertical) {
      return reverse ? '1px' : 'calc(100% - 1px)';
    }

    return '50%';
  };

  return {
    backgroundColor: 'transparent',
    transitionDuration: '0 !important',
    position: 'absolute',
    left: reverse && isVertical ? '0px' : 'inherit',
    top: reverse && isVertical ? '-3px' : 'inherit',
    ':after': {
      content: '""',
      display: 'block',
      maxHeight: '25px',
      height: isVertical ? '100%' : '2px',
      borderRadius,
      minWidth: isVertical ? '2px' : '20px',
      maxWidth: isLeftAligned ? '100%' : 'var(--epods--tab-under-width)',
      width: isVertical ? '2px' : '100%',
      position: 'absolute',
      backgroundColor: noUnderline ? 'transparent' : 'var(--epods--color-bg-primary)',
      ...marginSize('0', 'auto', '0', 'auto'),
      left: getLeftAlignment(),
      transform: 'translate(-50%, 50%)',
      bottom: isVertical ? '50%' : '1px',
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

export const tabBorderStyles = ({ noUnderline, orientation, fitTabs }: IDummyProps): StyleObject => {
  const isVertical = orientation === 'vertical';

  const dimensions = {
    get height() {
      if (isVertical) {
        return fitTabs ? '1px' : 'inherit';
      }

      return fitTabs ? '0px' : '1px';
    },
    get width() {
      return isVertical ? '1px' : 'inherit';
    },
  };

  return {
    opacity: noUnderline ? 0 : 1,
    height: dimensions.height,
    width: dimensions.width,
  };
};

export const tabListStyles = (
  { arrows, headerColor, fitTabs, tabsAlignment, size }: IDummyProps,
  showArrows: { left: boolean; right: boolean }
): StyleObject => {
  const isLeftAligned = tabsAlignment === 'left';

  const baseStyles = {
    ...marginSize('0', arrows && showArrows.right ? '40px' : '0px', '0', arrows && showArrows.left ? '40px' : '0px'),
    ...paddingSize('0', '0', '0', '0'),
    overflow: 'hidden',
    justifyContent: 'flex-start',
    display: fitTabs ? 'inline-flex' : 'flex',
    borderBottom: fitTabs ? '1px solid rgb(226, 226, 226)' : 'inherit',
    height: 'var(--epods--tabs-list-height)',
    ...(isLeftAligned && { gap: `var(--epods--tabs-items-gap-${size}, var(--epods--tabs-items-gap-default))` }),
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

export const iconContainerButton = (direction: string): StyleObject => ({
  display: 'block',
  cursor: 'pointer',
  borderWidth: '0',
  height: 'var(--epods--tabs-list-height)',
  width: '100%',
  paddingLeft: '4px',
  fontSize: '30px',
  backgroundColor: 'transparent',
  position: 'relative',
  zIndex: '10',
  top: '2px',
  left: '0',
});
