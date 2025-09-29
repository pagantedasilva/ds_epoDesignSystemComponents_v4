import { ReactNode } from 'react';
import { IconButtonProps } from '../Button/types';

export interface IconButtonExtendedProps extends Omit<IconButtonProps, 'iconBefore' | 'iconAfter' | 'children'> {
  /**
   * Icon name to render inside the button.
   */
  icon: ReactNode | string;
}
