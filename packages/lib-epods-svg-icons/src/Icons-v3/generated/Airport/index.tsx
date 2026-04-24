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
        <path d="M319.36 386.13A20.69 20.69 0 0 1 294.18 400.64L221.65 381.44L126.93 468.90L100.69 462.08L157.44 364.16L89.38 346.02L62.50 366.93L42.66 361.6L78.08 300.16L304.64 360.96A21.33 21.33 0 0 1 319.36 386.34M448 299.09L426.66 256.42H320L298.66 299.09L320 320.42H362.66V363.09H384V320.42H426.66zM469.33 85.76V43.09H42.66V85.76H320V235.09H426.66V85.76zM469.33 85.76" />
      </SvgIcon>
    );
  })
);

Airport.displayName = 'Airport';

export { Airport };
export type { IconComponentProps } from '../types';
