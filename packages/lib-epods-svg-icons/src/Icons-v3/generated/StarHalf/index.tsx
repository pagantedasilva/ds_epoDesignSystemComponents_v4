/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const StarHalf = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StarHalfIcon" ref={ref} {...props}>
        <path d="M256 183.04L336 135.04L315.09 225.92L385.92 288L292.05 295.89L256 382.08zM468.90 315.09L353.06 213.97L388.05 64L256 144L123.94 64L158.93 213.97L43.09 315.09L196.05 327.89L256 469.12L315.94 328.32zM468.90 315.09" />
      </SvgIcon>
    );
  })
);

StarHalf.displayName = 'StarHalf';

export { StarHalf };
export type { IconComponentProps } from '../types';
