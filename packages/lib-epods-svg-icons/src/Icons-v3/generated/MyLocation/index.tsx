/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MyLocation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MyLocationIcon" ref={ref} {...props}>
        <path d="M256 107.09C339.20 107.09 404.90 173.01 404.90 256S339.20 404.90 256 404.90S107.09 339.20 107.09 256S172.8 107.09 256 107.09M446.93 276.90H491.09V235.09H446.93A194.13 194.13 0 0 0 276.90 65.06V20.90H235.09V65.06A194.13 194.13 0 0 0 65.06 235.09H20.90V276.90H65.06A194.13 194.13 0 0 0 235.09 446.93V491.09H276.90V446.93C366.08 436.90 436.90 365.86 446.93 276.90M256 340.90A84.90 84.90 0 1 0 256 171.09A84.90 84.90 0 0 0 256 340.90M256 340.90" />
      </SvgIcon>
    );
  })
);

MyLocation.displayName = 'MyLocation';

export { MyLocation };
export type { IconComponentProps } from '../types';
