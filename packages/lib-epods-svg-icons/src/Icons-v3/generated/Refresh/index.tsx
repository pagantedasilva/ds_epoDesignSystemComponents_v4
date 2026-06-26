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
        <path d="M376.96 376.96L427.09 427.09V276.90H276.90L346.02 346.02A127.57 127.57 0 0 1 128 256C128 184.96 184.96 128 256 128A126.93 126.93 0 0 1 376.96 212.90H420.90A169.6 169.6 0 0 0 256 84.90A170.66 170.66 0 0 0 85.97 256A170.66 170.66 0 0 0 376.96 376.96M376.96 376.96" />
      </SvgIcon>
    );
  })
);

Refresh.displayName = 'Refresh';

export { Refresh };
export type { IconComponentProps } from '../types';
