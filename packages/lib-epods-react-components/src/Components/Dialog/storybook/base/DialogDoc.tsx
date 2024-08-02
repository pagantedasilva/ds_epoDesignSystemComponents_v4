import React, { FC } from 'react';
import { Dialog as BaseDialog, CLOSE_SOURCE, ROLE } from '../..';
import { ISmartCustomProps } from '../../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Sets whether the Modal should be displayed by easing in and out
   */
  animate?: boolean;
  /**
   * If true, focus will shift to the first interactive element within the modal
   */
  autofocus?: boolean;
  /**
   * If true, focus will be locked to the modal contents
   */
  focusLock?: boolean;
  /**
   * Content of the dialog
   */
  children?: React.ReactNode;
  /**
   * If true, adds a close dialog icon button.
   */
  closeable?: boolean;
  /**
   * Sets the status of the drawer
   */
  isOpen?: boolean;
  /**
   * Sets an HTML element  where to mount the dialog
   */
  mountNode?: HTMLElement;
  /**
   * Calls an onClose event
   */
  onClose?: (args: { closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE] }) => any;
  /**
   * Sets the modal role attribute
   */
  role?: ROLE[keyof ROLE];
  /**
   * Makes modal scrollable while cursor is over the modal's backdrop. Will be removed and implemented as the default behavior in the next major version.
   */
  unstable_ModalBackdropScroll?: boolean;
}

export const Dialog: FC<IPropTypes> = (props) => {
  return <BaseDialog {...props} />;
};

export default React.memo(Dialog);
