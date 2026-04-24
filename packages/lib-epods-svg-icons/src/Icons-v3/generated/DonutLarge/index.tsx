/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DonutLarge = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DonutLargeIcon" ref={ref} {...props}>
        <path d="M276.90 107.94C340.90 116.90 395.94 171.09 404.90 235.09H468.90A204.8 204.8 0 0 0 276.90 43.09zM404.90 276.90C395.94 340.90 340.90 395.09 276.90 404.05V468.90A204.8 204.8 0 0 0 468.90 276.90zM235.09 404.05C171.09 394.02 107.09 331.09 107.09 256S171.09 117.97 235.09 107.94V43.09C128 53.97 43.09 145.06 43.09 256S128 458.02 235.09 468.90zM235.09 404.05" />
      </SvgIcon>
    );
  })
);

DonutLarge.displayName = 'DonutLarge';

export { DonutLarge };
export type { IconComponentProps } from '../types';
