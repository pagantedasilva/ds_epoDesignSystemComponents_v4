/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalParking = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalParkingIcon" ref={ref} {...props}>
        <path d="M271.57 276.90A43.09 43.09 0 0 1 271.57 362.88H202.45V276.90zM266.45 448C337.49 448 394.45 391.04 394.45 320S337.49 192 266.45 192H202.45V64H117.54V448zM266.45 448" />
      </SvgIcon>
    );
  })
);

LocalParking.displayName = 'LocalParking';

export { LocalParking };
export type { IconComponentProps } from '../types';
