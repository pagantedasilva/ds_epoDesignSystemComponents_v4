/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ChartBar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ChartBarIcon" ref={ref} {...props}>
        <path d="M469.33 64H42.66V448H85.33V106.66H128V298.66H213.33V106.66H256V384H341.33V106.66H384V213.33H469.33zM469.33 64" />
      </SvgIcon>
    );
  })
);

ChartBar.displayName = 'ChartBar';

export { ChartBar };
export type { IconComponentProps } from '../types';
