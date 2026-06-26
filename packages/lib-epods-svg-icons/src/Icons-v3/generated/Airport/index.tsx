/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Airport = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AirportIcon" ref={ref} {...props}>
        <path d="M319.36 385.70A20.69 20.69 0 0 1 294.18 400.21L221.65 381.01L126.93 468.48L100.69 461.65L157.44 363.73L89.38 345.6L62.50 366.50L42.66 361.17L78.08 299.73L304.64 360.53A21.33 21.33 0 0 1 319.36 385.92M448 298.66L426.66 256H320L298.66 298.66L320 320H362.66V362.66H384V320H426.66zM469.33 85.33V42.66H42.66V85.33H320V234.66H426.66V85.33zM469.33 85.33" />
      </SvgIcon>
    );
  })
);

Airport.displayName = 'Airport';

export { Airport };
export type { IconComponentProps } from '../types';
