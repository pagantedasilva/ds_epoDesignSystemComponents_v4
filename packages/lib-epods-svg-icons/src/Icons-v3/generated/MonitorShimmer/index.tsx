/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MonitorShimmer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MonitorShimmerIcon" ref={ref} {...props}>
        <path d="M448 170.66H64V426.66H448zM448 469.33H64A42.66 42.66 0 0 1 21.33 426.66V170.66C21.33 147.2 40.53 128 64 128H213.33V85.33H170.66V42.66H341.33V85.33H298.66V128H448A42.66 42.66 0 0 1 490.66 170.66V426.66A42.66 42.66 0 0 1 448 469.33M320 394.66L306.77 365.44L277.33 352L306.77 338.56L320 309.33L333.44 338.56L362.66 352L333.44 365.44zM224 352L200.74 300.58L149.33 277.33L200.74 254.08L224 202.66L247.46 254.08L298.66 277.33L247.46 300.58zM224 352" />
      </SvgIcon>
    );
  })
);

MonitorShimmer.displayName = 'MonitorShimmer';

export { MonitorShimmer };
export type { IconComponentProps } from '../types';
