/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Snooze = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SnoozeIcon" ref={ref} {...props}>
        <path d="M192 275.30V318.4H320V280.42L243.2 190.4H320V147.30H192V186.34L268.8 275.30zM256 83.30C339.2 83.30 404.90 150.29 404.90 233.49S339.2 382.4 256 382.4S107.09 316.26 107.09 233.49C107.09 150.29 173.01 83.30 256 83.30M256 425.49A192 192 0 1 0 256 41.49A192 192 0 0 0 256 425.49M468.90 388.37L442.02 355.30L343.89 438.50L370.98 470.50zM168.10 438.29L69.97 356.37L43.09 388.37L140.8 470.29zM168.10 438.29" />
      </SvgIcon>
    );
  })
);

Snooze.displayName = 'Snooze';

export { Snooze };
export type { IconComponentProps } from '../types';
