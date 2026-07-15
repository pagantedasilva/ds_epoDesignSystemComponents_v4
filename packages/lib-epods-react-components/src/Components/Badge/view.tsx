import { useStyletron } from 'baseui';
import React from 'react';
import meta from '../../meta-data.json';
import { Tooltip } from '../Tooltip';
import { BadgeStyles, NotificationBadgeStyles } from './styles';
import { IBadgeProps } from './types';

export const View = (props: IBadgeProps & { rootRef }) => {
  const {
    rootRef,
    className,
    disabled = false,
    theme = 'grey',
    size = 'default',
    backgroundColor,
    textColor,
    borderStyle,
    borderColor,
    borderWidth,
    borderRadius,
    fontSize,
    fontWeight,
    disabledBackgroundColor,
    disabledBorderColor,
    disabledTextColor,
    isNotification,
    tooltipPlacement,
    ...rest
  } = props;
  const determinateSize = ['mini', 'compact'].includes(size) ? 'compact' : 'default';

  const styleProps = {
    backgroundColor,
    textColor,
    borderStyle,
    borderColor,
    borderWidth,
    borderRadius,
    fontSize,
    fontWeight,
    disabledBackgroundColor,
    disabledBorderColor,
    disabledTextColor,
  };

  const [css] = useStyletron();
  const styles = css(BadgeStyles(theme, determinateSize, { ...rest, ...styleProps }, disabled));
  const classNames = className ? `${className} ${styles}` : styles;

  return (
    <span data-epo={`epo-badge-${meta.version}`} ref={rootRef} className={classNames} {...rest}>
      {props.children}
    </span>
  );
};

export const NotificationBadge = (props: IBadgeProps & { rootRef }) => {
  const {
    rootRef,
    className,
    size = 'default',
    tooltipPlacement = 'auto',
    backgroundColor = 'var(--epods--color-bg-badge-blue)',
    theme,
    disabled,
    textColor,
    borderStyle,
    borderColor,
    borderWidth,
    borderRadius,
    fontSize,
    fontWeight,
    disabledBackgroundColor,
    disabledBorderColor,
    disabledTextColor,
    isNotification,
    children,
    ...rest
  } = props;
  const [css] = useStyletron();

  const styles = css(NotificationBadgeStyles(size, backgroundColor));
  const classNames = className ? `${styles} ${className}` : styles;

  return (
    <Tooltip content={children} placement={tooltipPlacement}>
      <span data-epo={`epo-dot-badge-${meta.version}`} ref={rootRef} className={classNames} {...rest}></span>
    </Tooltip>
  );
};
