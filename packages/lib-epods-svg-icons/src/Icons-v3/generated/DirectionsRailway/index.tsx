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
        <path d="M384 277.54V383.36H128V277.54zM256 127.36C279.04 127.36 299.09 147.41 299.09 170.45S279.04 213.54 256 213.54S212.90 193.49 212.90 170.45S232.96 127.36 256 127.36M84.90 159.36V383.36C84.90 458.45 162.13 469.54 256 469.54S427.09 458.45 427.09 383.36V159.36A74.66 74.66 0 0 0 352 85.54L384 53.54V42.45H128V53.54L160 85.54A74.66 74.66 0 0 0 84.90 159.36M84.90 159.36" />
      </SvgIcon>
    );
  })
);

DirectionsRailway.displayName = 'DirectionsRailway';

export { DirectionsRailway };
export type { IconComponentProps } from '../types';
