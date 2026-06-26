/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const TimeIndicatorLimit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TimeIndicatorLimitIcon" ref={ref} {...props}>
        <path d="M364.8 170.66H469.33V123.73H305.06V373.33H364.8zM256 398.93C241.06 403.20 226.13 405.33 209.06 405.33C117.33 405.33 42.66 339.20 42.66 256C42.66 215.46 59.73 179.20 91.73 151.46C106.66 136.53 125.86 125.86 145.06 119.46C164.26 110.93 187.73 108.80 209.06 108.80C226.13 108.80 241.06 110.93 256 115.20V147.20A140.8 140.8 0 0 0 115.2 172.80A113.06 113.06 0 0 0 76.8 258.13C76.8 290.13 91.73 320.00 115.2 343.46A162.13 162.13 0 0 0 256 369.06zM192 243.20V330.66H217.6V230.40L125.86 187.73L108.8 204.80zM192 243.20" />
      </SvgIcon>
    );
  })
);

TimeIndicatorLimit.displayName = 'TimeIndicatorLimit';

export { TimeIndicatorLimit };
export type { IconComponentProps } from '../types';
