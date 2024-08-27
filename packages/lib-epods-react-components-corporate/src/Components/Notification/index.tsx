import { Notification as BaseNotification } from '@epo/epods-react-components/lib/Components/Notification';
import React from 'react';
import { NotificationProps } from './types';

export const Notification = React.forwardRef((props: NotificationProps, ref) => {
  const { children, id, theme, overrideIcon, ...rest } = props;

  const mapTheme = (theme) => {
    switch (theme) {
      case 'message':
        return 'neutral';
      case 'error':
        return 'negative';
      default:
        return theme;
    }
  };

  const parsedTheme = mapTheme(theme);

  return (
    <BaseNotification
      {...rest}
      id={id}
      ref={ref}
      theme={parsedTheme}
      overrideIcon={overrideIcon || (theme === 'error' ? 'error' : undefined)}
    >
      {children}
    </BaseNotification>
  );
});
