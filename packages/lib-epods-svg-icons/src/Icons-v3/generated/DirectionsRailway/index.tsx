/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DirectionsRailway = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsRailwayIcon" ref={ref} {...props}>
        <path d="M384 299.09V404.90H128V299.09zM256 148.90C279.04 148.90 299.09 168.96 299.09 192S279.04 235.09 256 235.09S212.90 215.04 212.90 192S232.96 148.90 256 148.90M84.90 180.90V404.90C84.90 480 162.13 491.09 256 491.09S427.09 480 427.09 404.90V180.90A74.66 74.66 0 0 0 352 107.09L384 75.09V64H128V75.09L160 107.09A74.66 74.66 0 0 0 84.90 180.90M84.90 180.90" />
      </SvgIcon>
    );
  })
);

DirectionsRailway.displayName = 'DirectionsRailway';

export { DirectionsRailway };
export type { IconComponentProps } from '../types';
