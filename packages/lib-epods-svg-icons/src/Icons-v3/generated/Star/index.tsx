/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Star = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StarIcon" ref={ref} {...props}>
        <path d="M256 133.44L123.94 53.44L158.93 203.41L43.09 304.53L196.05 317.33L256 458.56L315.94 317.76L468.90 304.74L353.06 203.62L388.05 53.44zM256 133.44" />
      </SvgIcon>
    );
  })
);

Star.displayName = 'Star';

export { Star };
export type { IconComponentProps } from '../types';
