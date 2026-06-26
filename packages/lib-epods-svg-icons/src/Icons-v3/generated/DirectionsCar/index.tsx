/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DirectionsCar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsCarIcon" ref={ref} {...props}>
        <path d="M107.09 276.90H404.90L372.90 372.90H139.09zM372.90 171.09C391.04 171.09 404.90 184.96 404.90 203.09C404.90 221.01 391.04 235.09 372.90 235.09C354.98 235.09 340.90 221.01 340.90 203.09C340.90 184.96 354.98 171.09 372.90 171.09M139.09 171.09C157.01 171.09 171.09 184.96 171.09 203.09C171.09 221.01 157.01 235.09 139.09 235.09C120.96 235.09 107.09 221.01 107.09 203.09C107.09 184.96 120.96 171.09 139.09 171.09M404.05 384L448 256V84.90C448 72.96 439.04 64 427.09 64H404.90A20.48 20.48 0 0 0 384 84.90V107.09H128V84.90C128 72.96 119.04 64 107.09 64H84.90A20.48 20.48 0 0 0 64 84.90V256L107.94 384C112 396.8 125.01 404.90 139.09 404.90H372.90C386.98 404.90 400 397.01 404.05 384M404.05 384" />
      </SvgIcon>
    );
  })
);

DirectionsCar.displayName = 'DirectionsCar';

export { DirectionsCar };
export type { IconComponentProps } from '../types';
