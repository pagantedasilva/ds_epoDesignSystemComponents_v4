/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AirlineSeatFlat = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AirlineSeatFlatIcon" ref={ref} {...props}>
        <path d="M152.10 253.86A63.36 63.36 0 0 0 62.08 253.01A63.36 63.36 0 0 0 61.01 343.04A63.36 63.36 0 0 0 151.04 343.89A63.36 63.36 0 0 0 151.89 254.08M42.88 213.12H468.69V171.30H340.69V128H171.09V171.09H43.09zM468.69 277.12V235.30H192V363.30H384C430.93 363.30 468.90 324.26 468.90 277.12M468.90 277.12" />
      </SvgIcon>
    );
  })
);

AirlineSeatFlat.displayName = 'AirlineSeatFlat';

export { AirlineSeatFlat };
export type { IconComponentProps } from '../types';
