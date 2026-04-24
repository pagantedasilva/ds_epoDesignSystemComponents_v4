/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Refresh = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RefreshIcon" ref={ref} {...props}>
        <path d="M376.42 376.96L426.56 427.09V276.90H276.37L345.49 346.02A127.57 127.57 0 0 1 127.46 256.00C127.46 184.96 184.42 128.00 255.46 128.00A126.93 126.93 0 0 1 376.42 212.90H420.37A169.6 169.6 0 0 0 255.46 84.90A170.66 170.66 0 0 0 85.44 256.00A170.66 170.66 0 0 0 376.42 376.96M376.42 376.96" />
      </SvgIcon>
    );
  })
);

Refresh.displayName = 'Refresh';

export { Refresh };
export type { IconComponentProps } from '../types';
