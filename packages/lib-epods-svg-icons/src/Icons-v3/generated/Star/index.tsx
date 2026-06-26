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
        <path d="M256 144L123.94 64L158.93 213.97L43.09 315.09L196.05 327.89L256 469.12L315.94 328.32L468.90 315.30L353.06 214.18L388.05 64zM256 144" />
      </SvgIcon>
    );
  })
);

Star.displayName = 'Star';

export { Star };
export type { IconComponentProps } from '../types';
