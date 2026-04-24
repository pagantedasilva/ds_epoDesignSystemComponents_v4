/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Needle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NeedleIcon" ref={ref} {...props}>
        <path d="M229.01 183.78L198.72 213.86L229.01 244.16L258.88 213.86L289.17 244.16L259.09 274.02L288.96 304.32L319.46 274.24L349.54 304.10L289.17 364.69L138.34 213.86L198.72 153.49zM56.85 102.29L123.41 168.42L78.18 213.86L289.17 425.06L334.61 379.62L364.48 409.92L334.61 440.21L364.48 470.29L455.14 379.62L425.06 349.76L394.77 379.62L364.48 349.76L409.92 304.32L198.72 93.12L153.49 138.56L56.85 41.70zM56.85 102.29" />
      </SvgIcon>
    );
  })
);

Needle.displayName = 'Needle';

export { Needle };
export type { IconComponentProps } from '../types';
