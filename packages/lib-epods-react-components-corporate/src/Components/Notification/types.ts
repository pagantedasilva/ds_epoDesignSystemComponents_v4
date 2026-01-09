import { NotificationProps as BaseNotificationProps } from '@epo/epods-react-components/lib/Components/Notification';

type InternalProps = NonNullable<BaseNotificationProps['__internal']>;

type InternalPropsInherit<T extends keyof InternalProps> = InternalProps[T];

export type NotificationType = 'message' | 'information' | 'warning' | 'error';

export interface NotificationProps extends Omit<BaseNotificationProps, '__internal'> {
  /** Notification type that applies styles based on selection
   * @default "message"
   */
  type?: NotificationType;
  /**
   * Props to be applied to the icon next to the header.
   * @note This prop does not apply if a custom icon is defined.
   */
  iconProps?: InternalPropsInherit<'iconProps'>;
  /**
   * Custom icon replacing the default notification icon.
   */
  customIcon?: InternalPropsInherit<'customIcon'>;
}
