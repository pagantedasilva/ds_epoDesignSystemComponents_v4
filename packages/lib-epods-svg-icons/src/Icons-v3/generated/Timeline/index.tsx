/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Timeline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TimelineIcon" ref={ref} {...props}>
        <path d="M491.09 340.90C491.09 318.08 471.04 299.09 448 299.09Q441.81 298.88 436.90 299.94L360.96 224Q362.88 219.30 363.09 212.90A43.09 43.09 0 0 0 277.12 212.90Q277.12 219.30 279.04 224L224.00 279.04Q219.30 277.12 212.90 276.90Q206.72 277.12 202.02 279.04L104.96 181.97Q106.88 177.06 107.09 171.09C107.09 148.05 87.04 128 64 128A43.94 43.94 0 0 0 20.90 171.09C20.90 193.92 40.96 212.90 64 212.90Q70.4 213.12 75.09 212.05L171.94 308.90Q170.88 313.6 171.09 320C171.09 343.04 190.08 363.09 212.90 363.09C235.94 363.09 256 343.04 256 320Q256.21 313.6 254.93 308.90L308.90 254.93Q313.6 256.21 320 256.00Q326.4 256.21 331.09 254.93L407.04 330.02Q405.12 334.93 404.90 340.90C404.90 363.94 424.96 384 448 384S491.09 363.94 491.09 340.90M491.09 340.90" />
      </SvgIcon>
    );
  })
);

Timeline.displayName = 'Timeline';

export { Timeline };
export type { IconComponentProps } from '../types';
