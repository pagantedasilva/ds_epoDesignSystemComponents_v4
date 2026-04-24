/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PinDrop = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PinDropIcon" ref={ref} {...props}>
        <path d="M107.09 84.90H404.90V43.09H107.09zM212.90 340.90C212.90 318.08 232.96 299.09 256 299.09A42.66 42.66 0 0 1 299.09 340.90C299.09 363.94 279.04 384 256 384S212.90 363.94 212.90 340.90M384 340.90C384 244.90 256 107.09 256 107.09S128 244.90 128 340.90C128 411.94 184.96 468.90 256 468.90S384 411.94 384 340.90M384 340.90" />
      </SvgIcon>
    );
  })
);

PinDrop.displayName = 'PinDrop';

export { PinDrop };
export type { IconComponentProps } from '../types';
