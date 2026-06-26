/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CalendarClock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CalendarClockIcon" ref={ref} {...props}>
        <path d="M320 234.66H352V174.50L404.05 144.42L388.05 116.69L320 155.73zM405.33 341.33H106.66V106.66H206.29A149.33 149.33 0 0 0 405.33 305.70zM106.66 64A42.66 42.66 0 0 0 64 106.66V405.33C64 428.8 83.2 448 106.66 448H128V490.66H170.66V448H341.33V490.66H384V448H405.33A42.66 42.66 0 0 0 448 405.33V275.20A149.33 149.33 0 0 0 236.8 64zM341.33 274.13A103.46 103.46 0 1 1 341.33 67.2A103.46 103.46 0 0 1 341.33 274.13M341.33 274.13" />
      </SvgIcon>
    );
  })
);

CalendarClock.displayName = 'CalendarClock';

export { CalendarClock };
export type { IconComponentProps } from '../types';
