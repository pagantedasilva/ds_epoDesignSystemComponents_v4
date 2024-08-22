import { NotificationProps as BaseNotificationProps } from '@epo/epods-react-components/lib/Components/Notification';

export interface KIND {
  info: 'info';
  warning: 'warning';
  message: 'message';
  error: 'error';
}

export type NotificationProps = Omit<BaseNotificationProps, 'theme' | 'externalLink'> & {
  theme?: KIND[keyof KIND];
};
