import { Badge as BaseBadge } from '@epo/epods-react-components/lib/Components/Badge';
import React from 'react';
import { StyleObject, useStyletron } from '../../Themes';

export type CorporateBadgeProps = {
  children?: React.ReactNode;
  theme?: 'light' | 'dark' | 'info' | 'warning' | 'error' | 'success';
} & React.ComponentPropsWithRef<'span'>;

const CorporateBadgeStyles = (isNotification) => ({
  light: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
    textColor: 'var(--epods--color-corporate-cool-grey-15)',
    size: isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  } as any,
  dark: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  } as any,
  info: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-signal-info-icon)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
  warning: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-warning)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
  error: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-error)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
  success: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-success)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
});

const notficationStyles = (hideNotification) => {
  const _notification = hideNotification
    ? {}
    : {
        ':after': {
          content: '" "',
          backgroundColor: 'var(--epods--color-corporate-error)',
          width: '6px',
          height: '6px',
          position: 'absolute',
          top: '-6px',
          right: '-6px',
          borderRadius: '3px',
        },
      };
  return {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    ..._notification,
  } as StyleObject;
};

export const CorporateBadge = React.forwardRef((props: CorporateBadgeProps, ref) => {
  const { children, theme = 'light', className, ...rest } = props;

  const isNotification = children == '' || children == undefined;
  const _badgeStyles = CorporateBadgeStyles(isNotification);

  return (
    <BaseBadge
      {...rest}
      {..._badgeStyles[theme]}
      ref={ref}
      className={`${className || ''}`}
      isNotification={isNotification}
    >
      {children}
    </BaseBadge>
  );
});

export const CorporateBadgeNotification = React.forwardRef<
  HTMLDivElement,
  CorporateBadgeProps & { hideNotification?: boolean }
>((props: CorporateBadgeProps & { hideNotification?: boolean }, ref) => {
  const { children, theme = 'light', className, hideNotification = false, ...rest } = props;

  const [css] = useStyletron();

  return (
    <div
      {...rest}
      ref={ref}
      className={`${className || ''} position-relative ${css(notficationStyles(hideNotification))}`}
    >
      {children}
    </div>
  );
});
