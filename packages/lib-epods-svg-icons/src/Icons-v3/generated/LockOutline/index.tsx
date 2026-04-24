/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LockOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LockOutlineIcon" ref={ref} {...props}>
        <path d="M384 73.81V288.00H128V73.81zM189.86 372.90V329.81H322.13V372.90C322.13 408.96 292.05 439.04 256 439.04S189.86 408.74 189.86 372.90M384 329.81C407.04 329.81 427.09 310.82 427.09 288.00V73.81C427.09 50.98 407.04 32.00 384 32.00H128A42.66 42.66 0 0 0 84.90 73.81V288.00C84.90 310.82 104.96 329.81 128 329.81H148.90V372.90A107.09 107.09 0 0 0 363.09 372.90V329.81zM256 137.81A43.94 43.94 0 0 0 212.90 180.90C212.90 203.94 232.96 224.00 256 224.00S299.09 203.94 299.09 180.90S279.04 137.81 256 137.81M256 137.81" />
      </SvgIcon>
    );
  })
);

LockOutline.displayName = 'LockOutline';

export { LockOutline };
export type { IconComponentProps } from '../types';
