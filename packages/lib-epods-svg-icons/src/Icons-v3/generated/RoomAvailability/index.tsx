/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const RoomAvailability = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RoomAvailabilityIcon" ref={ref} {...props}>
        <path d="M352.64 254.72L330.02 277.33L225.92 173.22L180.69 218.45L158.08 195.84L225.92 128zM405.33 426.66H384V469.33H341.33V426.66H170.66V469.33H128V426.66H106.66A42.66 42.66 0 0 1 64.21 384L64 85.33C64 61.86 83.2 42.66 106.66 42.66H405.33A42.66 42.66 0 0 1 448 85.33V384A42.66 42.66 0 0 1 405.33 426.66M405.33 85.33H106.66V320H405.33zM405.33 85.33" />
      </SvgIcon>
    );
  })
);

RoomAvailability.displayName = 'RoomAvailability';

export { RoomAvailability };
export type { IconComponentProps } from '../types';
