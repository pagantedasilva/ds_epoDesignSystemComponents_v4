/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CheckCircle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CheckCircleIcon" ref={ref} {...props}>
        <path d="M212.90 148.90L404.90 340.90L375.04 372.05L212.90 209.91L136.96 286.08L107.09 255.99zM256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

CheckCircle.displayName = 'CheckCircle';

export { CheckCircle };
export type { IconComponentProps } from '../types';
