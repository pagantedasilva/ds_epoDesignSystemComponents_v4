import { Skeleton as BaseSkeleton } from '../index';
import React, { FC } from 'react';

import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Lets you choose whether the skeleton has an animation
   */
  animation?: boolean;

  /**
   * Defines the height of the skeleton root
   */
  height?: string;

  /**
   * Defines the number of sub elements in the skeleton root
   */
  rows?: number;

  /**
   * Defines the width of the skeleton root
   */
  width?: string;

  /**
   * borderRadius
   */
  borderRadius?: string;

  /**
   * rowHeight
   */
  rowHeight?: string;
}

export const Skeleton: FC<IPropTypes> = ({ height = '100px', width = '100px', ...rest }: IPropTypes) => {
  return <BaseSkeleton {...rest} height={height} width={width} />;
};

export default React.memo(Skeleton);
