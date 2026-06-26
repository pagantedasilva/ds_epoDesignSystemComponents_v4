/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DirectionsTransit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DirectionsTransitIcon" ref={ref} {...props}>
        <path d="M384 276.90V384H276.90V276.90zM352 148.90C369.92 148.90 384 162.98 384 180.90C384 199.04 369.92 212.90 352 212.90S320 199.04 320 180.90C320 162.98 334.08 148.90 352 148.90M235.09 276.90V384H128V276.90zM160 148.90C177.92 148.90 192 162.98 192 180.90C192 199.04 177.92 212.90 160 212.90S128 199.04 128 180.90C128 162.98 142.08 148.90 160 148.90M256 468.90C349.86 468.90 427.09 459.09 427.09 384V180.90A74.66 74.66 0 0 0 352 107.09L384 75.09V64H128V75.09L160 107.09A74.66 74.66 0 0 0 84.90 180.90V384C84.90 459.09 161.92 468.90 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

DirectionsTransit.displayName = 'DirectionsTransit';

export { DirectionsTransit };
export type { IconComponentProps } from '../types';
