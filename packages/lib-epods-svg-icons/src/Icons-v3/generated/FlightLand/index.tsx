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
        <path d="M299.09 203.94Q196.69 231.89 93.01 258.98L58.88 269.01V379.09L90.02 370.98L110.08 321.06L216.10 292.90V468.90L257.06 458.02L315.94 266.02L429.01 236.16A34.13 34.13 0 0 0 452.05 196.05A32 32 0 0 0 413.01 174.08zM52.90 107.09H459.09V64H52.90zM52.90 107.09" />
      </SvgIcon>
    );
  })
);

FlightLand.displayName = 'FlightLand';

export { FlightLand };
export type { IconComponentProps } from '../types';
