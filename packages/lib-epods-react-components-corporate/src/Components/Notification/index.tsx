import { Notification as BaseNotification } from '@epo/epods-react-components/src/Components/Notification';
import React from 'react';
import { NotificationProps } from './types';

export const Notification = React.forwardRef((props: NotificationProps, ref) => {
  const { children, id, theme, ...rest } = props;

  const mapTheme = (theme) => {
    switch (theme) {
      case 'message':
        return 'neutral';
      case 'error':
        return 'corp-error';
      default:
        return theme;
    }
  };

  const parsedTheme = mapTheme(theme);

  return (
    <BaseNotification {...rest} id={id} ref={ref} theme={parsedTheme} /* linksRight */>
      {children}
    </BaseNotification>
  );
});
