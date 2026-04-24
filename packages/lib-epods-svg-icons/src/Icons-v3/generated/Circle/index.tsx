/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Circle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CircleIcon" ref={ref} {...props}>
        <path d="M256 128A128 128 0 1 0 256 384A128 128 0 0 0 256 128M256 85.33A170.66 170.66 0 1 1 256 426.66A170.66 170.66 0 0 1 256 85.33M256 85.33" />
      </SvgIcon>
    );
  })
);

Circle.displayName = 'Circle';

export { Circle };
export type { IconComponentProps } from '../types';
