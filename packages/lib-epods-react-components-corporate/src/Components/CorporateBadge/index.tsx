import { Badge as BaseBadge } from '@epo/epods-react-components/lib/Components/Badge';
import React from 'react';

export type CorporateBadgeProps = {
  children?: React.ReactNode;
  theme?: 'light' | 'dark' | 'info' | 'warning' | 'error' | 'success';
  isNotification?: boolean;
  fontWeight?: 'regular' | 'semibold';
} & React.ComponentPropsWithRef<'span'>;

const CorporateBadgeStyles = (props) => ({
  light: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
    textColor: 'var(--epods--color-corporate-cool-grey-15)',
    size: props.isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  } as any,
  dark: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: props.isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  } as any,
  info: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-signal-info-icon)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: props.isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
  warning: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-warning)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: props.isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
  error: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-error)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: props.isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
  success: {
    borderStyle: 'none',
    borderRadius: '4px',
    backgroundColor: 'var(--epods--color-corporate-success)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
    size: props.isNotification ? 'compact' : 'mini',
    fontWeight: 'semibold',
  },
});

export const CorporateBadge = React.forwardRef((props: CorporateBadgeProps, ref) => {
 /*  const { isNotification, children, theme = 'light' } = props;
  const _badgeStyles = CorporateBadgeStyles(props);

  return (
    <span
      style={{
        position: 'relative',
        top: isNotification ? '6px' : '-3px',
      }}
    >
      <BaseBadge isNotification={isNotification} {..._badgeStyles[theme]} ref={ref}>
        {children}
      </BaseBadge>
    </span>
  ); */
  const { children, theme = 'light', className, ...rest } = props;
  const _badgeStyles = CorporateBadgeStyles(props);

  return (
    <BaseBadge {...rest} {..._badgeStyles[theme]} ref={ref} className={`${className || ''}`}>
      {children}
    </BaseBadge>
  );
});
