import { NotificationType } from '../types';
import { KIND } from '@epo/epods-react-components/lib/Components/Notification';

export const BgColorMap: Record<NotificationType, string> = {
  error: 'var(--epods--color-corporate-error-bg)',
  information: 'var(--epods--color-corporate-primary-blue-94)',
  message: 'var(--epods--color-corporate-cool-grey-94)',
  warning: 'var(--epods--color-corporate-warning-bg)',
};

export const actionMap: Record<NotificationType, string> = {
  message: 'More information',
  information: 'Undo',
  warning: 'Copy',
  error: 'Retry',
};

export const themeMap: Record<NotificationType, KIND> = {
  error: 'negative',
  information: 'info',
  message: 'neutral',
  warning: 'warning',
};
