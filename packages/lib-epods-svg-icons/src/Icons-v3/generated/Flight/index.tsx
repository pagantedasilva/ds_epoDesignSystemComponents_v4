/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Flight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlightIcon" ref={ref} {...props}>
        <path d="M458.45 171.09L287.36 224V107.09L330.45 75.09V43.09L255.36 64L181.54 43.09V75.09L223.36 107.09V224L53.54 171.09V212.90L223.36 320V436.90C223.36 455.04 237.44 468.90 255.36 468.90C273.49 468.90 287.36 455.04 287.36 436.90V320L458.45 212.90zM458.45 171.09" />
      </SvgIcon>
    );
  })
);

Flight.displayName = 'Flight';

export { Flight };
export type { IconComponentProps } from '../types';
