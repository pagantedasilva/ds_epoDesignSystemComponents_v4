/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pending = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PendingIcon" ref={ref} {...props}>
        <path d="M165.97 381.54H250.45Q271.14 381.54 288.42 377.70Q306.13 373.86 318.71 364.69Q331.30 355.30 338.77 340.58T346.02 304.10Q346.02 283.41 338.77 267.84Q331.30 252.48 318.29 242.24A85.33 85.33 0 0 0 287.99 227.30Q270.93 222.61 250.45 222.61H210.34V130.45H165.97zM247.03 258.24Q302.50 258.24 302.29 304.10Q302.29 327.78 288.42 336.53A74.66 74.66 0 0 1 246.82 345.92H210.55V258.45zM247.03 258.24" />
      </SvgIcon>
    );
  })
);

Pending.displayName = 'Pending';

export { Pending };
export type { IconComponentProps } from '../types';
