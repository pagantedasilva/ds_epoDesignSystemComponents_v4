import { Feedback as BaseFeedback } from '../index';
import React, { FC } from 'react';

import { ISmartCustomProps, KIND } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * The number of milliseconds to wait before automatically dismissing a notification. This behavior is disabled when the value is set to 0.
   */
  autoHideDuration?: number;
  /**
   * Shows the cross button at the top right corner.
   */
  closeable?: boolean;
  /**
   * @deprecated (Will be removed in upcoming versions, use `theme` prop instead)
   * Different colors for different notifications. Superseded by `theme`, which
   * now also applies the predefined title previously controlled by `kind`.
   */
  kind?: keyof typeof KIND;
  /**
   * Defines the colour code, icon and predefined title for a feedback variant.
   */
  theme?: keyof typeof KIND;
  /**
   * Shows the title in a tooltip
   */
  displayTitleOnTooltip?: boolean;
  /**
   * Triggered with onClose event.
   */
  onClose?: () => any;
  /**
   * Triggered with onBlur event.
   */
  onBlur?: (e: React.FocusEvent) => unknown;
  /**
   * Triggered with onFocus event.
   */
  onFocus?: (e: React.FocusEvent) => unknown;
  /**
   * Triggered with onMouseEnter event.
   */
  onMouseEnter?: (e: React.MouseEvent) => unknown;
  /**
   * Triggered with onMouseLeave event.
   */
  onMouseLeave?: (e: React.MouseEvent) => unknown;
  /**
   * React control property.
   */
  key?: React.Key;
}

export const Feedback: FC<IPropTypes> = (props) => {
  return <BaseFeedback {...props} />;
};

export default React.memo(Feedback);
