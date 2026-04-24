/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SignalWifiOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SignalWifiOffIcon" ref={ref} {...props}>
        <path d="M69.86 469.54C192.32 346.88 315.2 225.06 436.8 101.54L409.92 74.45L338.88 145.49L255.89 42.45L8 351.57C12.90 355.41 40 377.38 85.86 398.50L42.98 442.45zM504 351.57L387.94 206.50L166.93 426.45C193.81 432.42 223.89 436.48 255.89 436.48C398.82 436.48 493.97 358.4 504 351.57M504 351.57" />
      </SvgIcon>
    );
  })
);

SignalWifiOff.displayName = 'SignalWifiOff';

export { SignalWifiOff };
export type { IconComponentProps } from '../types';
