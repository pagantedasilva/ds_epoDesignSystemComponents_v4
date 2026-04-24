/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Timer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TimerIcon" ref={ref} {...props}>
        <path d="M256.10 73.81C339.30 73.81 405.01 140.80 405.01 224.00S339.30 372.90 256.10 372.90S107.19 306.77 107.19 224.00C107.19 140.80 173.11 73.81 256.10 73.81M406.07 343.04A191.57 191.57 0 0 0 256.10 32.00A192 192 0 0 0 256.10 416.00C300.90 416.00 343.14 398.93 376.21 372.90L406.07 403.84Q422.71 390.40 435.94 373.97zM235.19 202.24V330.24H277.01V202.24zM320.10 479.78V436.90H192.10V480.00zM320.10 479.78" />
      </SvgIcon>
    );
  })
);

Timer.displayName = 'Timer';

export { Timer };
export type { IconComponentProps } from '../types';
