/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CloudCircle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CloudCircleIcon" ref={ref} {...props}>
        <path d="M352 171.09A53.33 53.33 0 0 1 404.90 224A53.33 53.33 0 0 1 352 276.90H340.90C340.90 323.84 302.93 363.09 256 363.09A85.33 85.33 0 0 1 174.08 298.02L171.09 299.09C136.10 299.09 107.09 270.08 107.09 235.09S136.10 171.09 171.09 171.09zM256 468.90A212.48 212.48 0 0 0 468.90 256A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 256A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

CloudCircle.displayName = 'CloudCircle';

export { CloudCircle };
export type { IconComponentProps } from '../types';
