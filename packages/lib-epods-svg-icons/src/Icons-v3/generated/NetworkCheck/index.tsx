/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NetworkCheck = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NetworkCheckIcon" ref={ref} {...props}>
        <path d="M107.09 235.09A209.06 209.06 0 0 0 262.82 296.10L235.09 235.09C203.94 230.82 173.01 215.89 148.90 192zM363.09 192A170.66 170.66 0 0 1 337.06 212.90L349.01 274.98A213.33 213.33 0 0 0 404.90 235.09zM448 276.90A277.33 277.33 0 0 1 360.10 336L370.98 395.94A320 320 0 0 0 491.09 320zM20.90 320A332.8 332.8 0 0 0 314.02 411.94L289.06 354.98C209.06 365.01 124.8 337.92 64 276.90zM339.2 404.90C345.17 404.90 350.29 401.06 350.29 395.09L298.24 119.89V119.04C294.18 99.84 276.26 84.90 256.21 84.90A42.66 42.66 0 0 0 212.90 128C212.90 135.04 215.04 142.93 218.02 148.90L328.96 397.01Q331.09 404.48 338.98 404.90M338.98 404.90" />
      </SvgIcon>
    );
  })
);

NetworkCheck.displayName = 'NetworkCheck';

export { NetworkCheck };
export type { IconComponentProps } from '../types';
