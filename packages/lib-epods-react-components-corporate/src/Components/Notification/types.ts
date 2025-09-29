import { NotificationProps as BaseNotificationProps } from '@epo/epods-react-components/lib/Components/Notification';

export type NotificationType = 'message' | 'information' | 'warning' | 'error';

export interface NotificationProps extends Omit<BaseNotificationProps, '__internal'> {
  /** Notification type that applies styles based on selection
   * @default "message"
   */
  type?: NotificationType;
}
