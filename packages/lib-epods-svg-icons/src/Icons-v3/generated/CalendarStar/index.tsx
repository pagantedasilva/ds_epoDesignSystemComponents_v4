/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CalendarStar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CalendarStarIcon" ref={ref} {...props}>
        <path d="M405.33 85.33H106.66V320H405.33zM341.33 469.33V426.66H170.66V469.33H128V426.66H106.66A42.66 42.66 0 0 1 64 384V85.33C64 61.86 83.2 42.66 106.66 42.66H405.33A42.66 42.66 0 0 1 448 85.33V384A42.66 42.66 0 0 1 405.33 426.66H384V469.33zM232.10 234.66H155.09L217.38 189.86L193.70 116.05L256 161.49L318.29 116.05L294.4 189.44L356.69 234.66H279.89L256 308.05zM232.10 234.66" />
      </SvgIcon>
    );
  })
);

CalendarStar.displayName = 'CalendarStar';

export { CalendarStar };
export type { IconComponentProps } from '../types';
