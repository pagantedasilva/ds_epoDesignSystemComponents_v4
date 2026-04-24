/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CarBrakeParking = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CarBrakeParkingIcon" ref={ref} {...props}>
        <path d="M256 448C149.33 448 64 362.66 64 256S149.33 64 256 64S448 149.33 448 256S362.66 448 256 448M256 106.66C172.8 106.66 106.66 172.8 106.66 256S172.8 405.33 256 405.33S405.33 339.20 405.33 256S339.2 106.66 256 106.66M437.33 74.66C484.26 121.6 512 185.6 512 256S484.26 390.4 437.33 437.33L413.86 413.86A221.86 221.86 0 0 0 413.86 98.13zM98.13 98.13A221.86 221.86 0 0 0 98.13 413.86L74.66 437.33C27.73 390.4 0 326.40 0 256S27.73 121.6 74.66 74.66zM202.66 362.66V149.33H245.33V234.66H288A42.66 42.66 0 0 1 330.66 277.33V320A42.66 42.66 0 0 1 288 362.66zM245.33 320H288V277.33H245.33zM245.33 320" />
      </SvgIcon>
    );
  })
);

CarBrakeParking.displayName = 'CarBrakeParking';

export { CarBrakeParking };
export type { IconComponentProps } from '../types';
