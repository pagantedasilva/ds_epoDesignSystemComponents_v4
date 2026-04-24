/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CalendarMonth = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CalendarMonthIcon" ref={ref} {...props}>
        <path d="M192 277.33V234.66H149.33V277.33zM277.33 277.33V234.66H234.66V277.33zM362.66 277.33V234.66H320V277.33zM405.33 426.66A42.66 42.66 0 0 0 448 384V85.33A42.66 42.66 0 0 0 405.33 42.66H106.66A42.66 42.66 0 0 0 64 85.33V384C64 407.46 83.2 426.66 106.66 426.66H128V469.33H170.66V426.66H341.33V469.33H384V426.66zM405.33 85.33V320H106.66V85.33zM192 192V149.33H149.33V192zM277.33 192V149.33H234.66V192zM362.66 192V149.33H320V192zM362.66 192" />
      </SvgIcon>
    );
  })
);

CalendarMonth.displayName = 'CalendarMonth';

export { CalendarMonth };
export type { IconComponentProps } from '../types';
