import { StyleObject } from '@epo/epods-react-components/lib/Themes';
import { BadgeThemeType } from './types';

export const BadgeStyles = (theme: BadgeThemeType, isNotification: boolean) => ({
  backgroundColor: `var(--epods--color-bg-badge-${theme})`,
  textColor: ['yellow', 'white'].includes(theme)
    ? 'var(--epods--color-text-primary)'
    : 'var(--epods--color-corporate-neutral-white)',
  size: isNotification ? 'compact' : 'mini',
});

export const notificationStyles = (hideNotification) => {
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
