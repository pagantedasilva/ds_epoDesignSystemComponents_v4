/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Alarm = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AlarmIcon" ref={ref} {...props}>
        <path d="M256 83.30C339.2 83.30 404.90 150.29 404.90 233.49S339.2 382.4 256 382.4S107.09 316.26 107.09 233.49C107.09 150.29 173.01 83.30 256 83.30M256 425.49A192 192 0 1 0 256 41.49A192 192 0 0 0 256 425.49M267.09 339.30V227.30L352 177.38L336 151.36L235.09 211.30V339.30zM168.10 438.29L69.97 356.37L43.09 388.37L140.8 470.29zM468.90 388.37L442.02 355.30L343.89 438.50L370.98 470.50zM468.90 388.37" />
      </SvgIcon>
    );
  })
);

Alarm.displayName = 'Alarm';

export { Alarm };
export type { IconComponentProps } from '../types';
