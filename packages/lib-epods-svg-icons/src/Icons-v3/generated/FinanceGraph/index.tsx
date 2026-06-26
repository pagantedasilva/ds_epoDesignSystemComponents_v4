/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FinanceGraph = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FinanceGraphIcon" ref={ref} {...props}>
        <path d="M128 160L64 97.28V277.33H128zM234.66 199.25L201.17 227.84L170.66 199.68V362.66H234.66zM341.33 234.66L277.33 170.66V448H341.33zM401.06 238.93L362.66 277.33H469.33V170.66L431.14 208.85L277.33 56.32L203.30 120.74L122.66 42.66H64L202.02 177.92L277.33 114.34zM401.06 238.93" />
      </SvgIcon>
    );
  })
);

FinanceGraph.displayName = 'FinanceGraph';

export { FinanceGraph };
export type { IconComponentProps } from '../types';
