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
        <path d="M256 172.48L336 124.48L315.09 215.36L385.92 277.44L292.05 285.33L256 371.52zM468.90 304.53L353.06 203.41L388.05 53.44L256 133.44L123.94 53.44L158.93 203.41L43.09 304.53L196.05 317.33L256 458.56L315.94 317.76zM468.90 304.53" />
      </SvgIcon>
    );
  })
);

StarHalf.displayName = 'StarHalf';

export { StarHalf };
export type { IconComponentProps } from '../types';
