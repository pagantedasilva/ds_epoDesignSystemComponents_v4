/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CheckList = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CheckListIcon" ref={ref} {...props}>
        <path d="M469.33 362.66H277.33V320H469.33zM469.33 192H277.33V149.33H469.33zM118.18 277.33L42.66 352.85L72.74 382.72L117.97 337.70L208.42 428.16L238.50 398.08zM118.18 106.66L42.66 182.18L72.74 212.05L117.97 167.04L208.42 257.49L238.50 227.41zM118.18 106.66" />
      </SvgIcon>
    );
  })
);

CheckList.displayName = 'CheckList';

export { CheckList };
export type { IconComponentProps } from '../types';
