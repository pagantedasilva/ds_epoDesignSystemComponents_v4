/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DonutSmall = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DonutSmallIcon" ref={ref} {...props}>
        <path d="M276.90 194.98C298.02 200.96 309.97 216.96 317.01 235.09H468.90A209.06 209.06 0 0 0 276.90 43.09zM317.01 276.90C309.97 295.04 297.81 311.04 276.90 317.01V468.90A209.06 209.06 0 0 0 468.90 276.90zM235.09 317.01C213.97 308.05 192 283.73 192 256S213.97 203.94 235.09 194.98V43.09C128 53.97 43.09 145.06 43.09 256S128 458.02 235.09 468.90zM235.09 317.01" />
      </SvgIcon>
    );
  })
);

DonutSmall.displayName = 'DonutSmall';

export { DonutSmall };
export type { IconComponentProps } from '../types';
