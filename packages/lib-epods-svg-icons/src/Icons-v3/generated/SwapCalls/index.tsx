/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SwapCalls = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SwapCallsIcon" ref={ref} {...props}>
        <path d="M384 416L468.90 329.81H404.90V180.90A84.90 84.90 0 1 0 235.09 180.90V329.81C235.09 352.85 215.04 372.90 192 372.90S148.90 352.85 148.90 329.81V180.90H212.90L128 96L43.09 180.90H107.09V329.81C107.09 376.74 145.06 416 192 416S276.90 376.96 276.90 329.81V180.90C276.90 157.86 296.96 137.81 320 137.81S363.09 157.86 363.09 180.90V329.81H299.09zM384 416" />
      </SvgIcon>
    );
  })
);

SwapCalls.displayName = 'SwapCalls';

export { SwapCalls };
export type { IconComponentProps } from '../types';
