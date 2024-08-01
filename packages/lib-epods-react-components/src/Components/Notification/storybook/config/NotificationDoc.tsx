import { Notification as BaseNotification } from '../../index';
import React, { FC } from 'react';
import { ISmartCustomProps } from '../../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * The number of milliseconds to wait before automatically dismissing a notification. This behavior is disabled when the value is set to 0.
   */
  autoHideDuration?: number;
  /**
   * Additional uncontrolled elements to render
   */
  children?: React.ReactNode;
  /**
   * If true, adds a close notification icon button
   */
  closeable?: boolean;
  /**
   * Calls an onClose event
   */
  onClose?: () => any;
  /**
   * Calls an onBlur event
   */
  onBlur?: (e: React.FocusEvent) => unknown;
  /**
   * Calls an onFocus event
   */
  onFocus?: (e: React.FocusEvent) => unknown;
  /**
   * Calls an onMouseEnter event
   */
  onMouseEnter?: (e: React.MouseEvent) => unknown;
  /**
   * Calls an onMouseLeave event
   */
  onMouseLeave?: (e: React.MouseEvent) => unknown;

  /**
   * Sets the key property
   */
  key?: React.Key;
}

export const Notification: FC<IPropTypes> = (props) => {
  return <BaseNotification {...props} />;
};

export default React.memo(Notification);
