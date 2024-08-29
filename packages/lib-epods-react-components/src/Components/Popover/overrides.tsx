import * as meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { borderColor, borderWidth, borderRadius } from '../../Utilities/utils/Theming';
import { popoverArrow, popoverBaseStyle } from './styles';

export const overrides = (props: any) => {
  const {
    accessibilityType,
    focusLock,
    autoFocus,
    returnFocus,
    ignoreBoundary,
    onMouseEnterDelay,
    onMouseLeaveDelay,
    placement,
    showArrow,
    triggerType,
    mountNode,
    animateOutTime,
    popperOptions,
    renderAll,
    children,
    content,
    overrides = {},
    isOpen,
    onClickOutside,
    initialState,
    dismissOnEsc,
    dismissOnClickOutside,
    onEsc,
    onClick,
    inverted,
    ...rest
  } = props;

  return {
    Body: {
      style: {
        boxShadow: 'none',
        ...borderColor(
          props.inverted ? 'var(--epods--popover-border-inverted-color)' : 'var(--epods--popover-border-color)'
        ),
        ...borderWidth(
          props.inverted ? 'var(--epods--popover-border-inverted-width)' : 'var(--epods--popover-border-width)'
        ),
        ...borderRadius('var(-epods--popover-radius)'),
        borderStyle: props.inverted
          ? 'var(--epods--popover-border-inverted-style)'
          : 'var(--epods--popover-border-style)',
      },
      props: {
        'data-epo': `epo-popover-${meta.version}`,
        part: `epo-popover-${meta.version}`,
        ...rest,
      },
    },
    Inner: {
      props: {
        ...getBaseCustomProps(props),
        $as: 'div',
      },
      style: ({ $theme }: any) => {
        return {
          ...popoverBaseStyle(props),
        };
      },
    },
    Arrow: {
      style: ({ $theme }: any) => {
        return {
          ...popoverArrow(props),
        };
      },
    },
  };
};
