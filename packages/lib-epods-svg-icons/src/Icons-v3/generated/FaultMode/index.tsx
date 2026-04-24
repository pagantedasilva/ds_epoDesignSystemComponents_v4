/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FaultMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FaultModeIcon" ref={ref} {...props}>
        <path d="M309.44 448L266.77 490.66H96.10Q78.40 490.66 65.81 477.86Q53.01 465.70 53.22 448V192Q53.22 174.29 65.81 162.13Q78.40 149.33 96.32 149.33H245.22V85.33L330.77 170.66L245.44 256V192H96.10V448zM458.77 298.66V64Q458.77 46.29 446.18 34.13Q433.60 21.33 416.32 21.33H181.22Q163.94 21.33 151.36 34.13Q138.56 46.29 138.77 64V106.66H181.44V64H416.10V256H309.44V362.66H181.44V234.66H138.77V362.66Q138.77 380.37 151.36 392.96Q163.94 405.76 181.22 405.54H352.32z" />
      </SvgIcon>
    );
  })
);

FaultMode.displayName = 'FaultMode';

export { FaultMode };
export type { IconComponentProps } from '../types';
