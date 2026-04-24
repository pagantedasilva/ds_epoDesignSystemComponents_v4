/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DirectionsBoat = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsBoatIcon" ref={ref} {...props}>
        <path d="M128 384V299.09L256 340.90L384 299.09V384zM84.05 107.09L43.94 248.96C39.25 263.25 48 272.64 58.02 276.05L84.90 285.01V384C84.90 407.04 104.96 427.09 128 427.09H192V491.09H320V427.09H384C407.04 427.09 427.09 407.04 427.09 384V285.01L453.97 276.05C464 272.64 472.74 263.25 468.05 248.96L427.94 107.09H427.09C392.96 107.09 362.02 125.01 340.90 148.90A115.2 115.2 0 0 0 256 107.09C221.86 107.09 192 125.01 171.09 148.90A117.33 117.33 0 0 0 84.90 107.09zM427.09 64H468.90V20.90H427.09A192 192 0 0 0 340.90 42.02A183.46 183.46 0 0 0 171.09 42.02A192 192 0 0 0 84.90 20.90H43.09V64H84.90C114.98 64 145.06 74.02 171.09 91.94A147.2 147.2 0 0 1 340.90 91.94A149.33 149.33 0 0 1 427.09 64M427.09 64" />
      </SvgIcon>
    );
  })
);

DirectionsBoat.displayName = 'DirectionsBoat';

export { DirectionsBoat };
export type { IconComponentProps } from '../types';
