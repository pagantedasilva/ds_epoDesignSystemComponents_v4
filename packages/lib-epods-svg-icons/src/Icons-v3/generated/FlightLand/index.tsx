/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FlightLand = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlightLandIcon" ref={ref} {...props}>
        <path d="M299.09 193.49Q196.69 221.44 93.01 248.53L58.88 258.56V368.64L90.02 360.53L110.08 310.61L216.10 282.45V458.45L257.06 447.57L315.94 255.57L429.01 225.70A34.13 34.13 0 0 0 452.05 185.6A32 32 0 0 0 413.01 163.62zM52.90 96.64H459.09V53.54H52.90zM52.90 96.64" />
      </SvgIcon>
    );
  })
);

FlightLand.displayName = 'FlightLand';

export { FlightLand };
export type { IconComponentProps } from '../types';
