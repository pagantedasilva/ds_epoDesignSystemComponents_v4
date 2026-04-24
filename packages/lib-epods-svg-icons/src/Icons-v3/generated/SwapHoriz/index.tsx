/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SwapHoriz = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SwapHorizIcon" ref={ref} {...props}>
        <path d="M448 320L363.09 235.09V299.09H212.90V340.90H363.09V404.90zM148.90 276.90V212.90H299.09V171.09H148.90V107.09L64 192zM148.90 276.90" />
      </SvgIcon>
    );
  })
);

SwapHoriz.displayName = 'SwapHoriz';

export { SwapHoriz };
export type { IconComponentProps } from '../types';
