/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Expand = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExpandIcon" ref={ref} {...props}>
        <path d="M175.04 144.74L265.70 235.41L235.62 265.28L144.96 174.82L99.52 220.05L99.73 99.52H220.26zM291.94 412.48L412.48 412.26V291.73L367.46 336.95L276.8 246.29L246.93 276.37L337.38 367.04zM291.94 412.48" />
      </SvgIcon>
    );
  })
);

Expand.displayName = 'Expand';

export { Expand };
export type { IconComponentProps } from '../types';
