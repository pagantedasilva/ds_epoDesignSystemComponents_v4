/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FlightTakeoff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlightTakeoffIcon" ref={ref} {...props}>
        <path d="M471.55 311.89C475.60 294.82 465.57 277.97 448.51 273.06L242.43 218.02L129.36 188.16L95.44 177.92L39.55 273.92L70.48 282.02L112.51 250.02L218.53 277.97L130.43 430.93L171.60 442.02L318.59 305.06L432.51 334.93C449.57 340.05 467.49 328.96 471.55 311.89M53.41 113.06H459.60V69.97H53.41zM53.41 113.06" />
      </SvgIcon>
    );
  })
);

FlightTakeoff.displayName = 'FlightTakeoff';

export { FlightTakeoff };
export type { IconComponentProps } from '../types';
