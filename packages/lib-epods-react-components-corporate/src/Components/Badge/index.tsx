import { Badge as BaseBadge } from '@epo/epods-react-components/lib/Components/Badge';
import React from 'react';
import { BadgeStyles, notificationStyles } from './styles';
import { useStyletron } from '../../Themes';
import { TBadgeColors, CorporateBadgeProps } from './types';

export const Badge = React.forwardRef((props: CorporateBadgeProps, ref) => {
  const { children, theme = TBadgeColors.blue, className, ...rest } = props;
  const isNotification = children == '' || children == undefined;
  const _badgeStyles = BadgeStyles(theme, isNotification);
  return (
    <BaseBadge
      {...rest}
      {..._badgeStyles}
      ref={ref}
      className={`${className || ''} border-0`}
      isNotification={isNotification}
    >
      {children}
    </BaseBadge>
  );
});

export const BadgeNotification = React.forwardRef<HTMLDivElement, CorporateBadgeProps & { hideNotification?: boolean }>(
  (props: CorporateBadgeProps & { hideNotification?: boolean }, ref) => {
    const { children, theme = TBadgeColors.blue, className, hideNotification = false, ...rest } = props;

    const [css] = useStyletron();

    return (
      <div
        {...rest}
        ref={ref}
        className={`position-relative ${css(notificationStyles(hideNotification))} ${className || ''}`}
      >
        {children}
      </div>
    );
  }
);
