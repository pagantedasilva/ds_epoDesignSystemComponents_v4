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
        <path d="M448 171.09L276.90 224V107.09L320 75.09V43.09L244.90 64L171.09 43.09V75.09L212.90 107.09V224L43.09 171.09V212.90L212.90 320V436.90C212.90 455.04 226.98 468.90 244.90 468.90C263.04 468.90 276.90 455.04 276.90 436.90V320L448 212.90zM448 171.09" />
      </SvgIcon>
    );
  })
);

Flight.displayName = 'Flight';

export { Flight };
export type { IconComponentProps } from '../types';
