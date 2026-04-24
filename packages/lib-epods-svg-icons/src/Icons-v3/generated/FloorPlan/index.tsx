/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FloorPlan = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FloorPlanIcon" ref={ref} {...props}>
        <path d="M213.33 405.33V298.66H192V405.33H106.66V234.66H192V256H213.33V149.33H192V213.33H106.66V106.66H256V149.33H277.33V106.66H405.33V149.33H448V64H64V448H448V192H405.33V298.66H277.33V192H256V320H405.33V405.33zM213.33 405.33" />
      </SvgIcon>
    );
  })
);

FloorPlan.displayName = 'FloorPlan';

export { FloorPlan };
export type { IconComponentProps } from '../types';
