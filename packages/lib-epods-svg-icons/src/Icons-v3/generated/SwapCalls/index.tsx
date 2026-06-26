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
        <path d="M384 427.09L468.90 340.90H404.90V192A84.90 84.90 0 1 0 235.09 192V340.90C235.09 363.94 215.04 384 192 384S148.90 363.94 148.90 340.90V192H212.90L128 107.09L43.09 192H107.09V340.90C107.09 387.84 145.06 427.09 192 427.09S276.90 388.05 276.90 340.90V192C276.90 168.96 296.96 148.90 320 148.90S363.09 168.96 363.09 192V340.90H299.09zM384 427.09" />
      </SvgIcon>
    );
  })
);

SwapCalls.displayName = 'SwapCalls';

export { SwapCalls };
export type { IconComponentProps } from '../types';
