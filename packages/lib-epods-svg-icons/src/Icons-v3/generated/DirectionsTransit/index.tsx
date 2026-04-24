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
        <path d="M384 266.45V373.54H276.90V266.45zM352 138.45C369.92 138.45 384 152.53 384 170.45C384 188.58 369.92 202.45 352 202.45S320 188.58 320 170.45C320 152.53 334.08 138.45 352 138.45M235.09 266.45V373.54H128V266.45zM160 138.45C177.92 138.45 192 152.53 192 170.45C192 188.58 177.92 202.45 160 202.45S128 188.58 128 170.45C128 152.53 142.08 138.45 160 138.45M256 458.45C349.86 458.45 427.09 448.64 427.09 373.54V170.45A74.66 74.66 0 0 0 352 96.64L384 64.64V53.54H128V64.64L160 96.64A74.66 74.66 0 0 0 84.90 170.45V373.54C84.90 448.64 161.92 458.45 256 458.45M256 458.45" />
      </SvgIcon>
    );
  })
);

DirectionsTransit.displayName = 'DirectionsTransit';

export { DirectionsTransit };
export type { IconComponentProps } from '../types';
