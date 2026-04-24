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
        <path d="M469.33 351.25H277.33V308.58H469.33zM469.33 180.58H277.33V137.92H469.33zM118.18 265.92L42.66 341.44L72.74 371.30L117.97 326.29L208.42 416.74L238.50 386.66zM118.18 95.25L42.66 170.77L72.74 200.64L117.97 155.62L208.42 246.08L238.50 216zM118.18 95.25" />
      </SvgIcon>
    );
  })
);

CheckList.displayName = 'CheckList';

export { CheckList };
export type { IconComponentProps } from '../types';
