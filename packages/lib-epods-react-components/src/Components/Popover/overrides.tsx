import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { borderColor, borderRadius, borderWidth } from '../../Utilities/utils/Theming';
import { popoverArrow, popoverBaseStyle } from './styles';

export const overrides = (props) => {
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
    popoverMargin,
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
      style: {
        ...popoverBaseStyle(props),
      },
    },
    Arrow: {
      style: {
        ...popoverArrow(props),
        ...borderColor(props.inverted ? 'var(--epods--color-border-light)' : 'none'),
        ...borderWidth(props.inverted ? 'var(--epods--border-width)' : '0px'),
        borderStyle: 'solid',
      },
    },
  };
};
