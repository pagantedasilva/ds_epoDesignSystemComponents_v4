/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CalendarCursor = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CalendarCursorIcon" ref={ref} {...props}>
        <path d="M462.93 58.45L432.85 28.37L363.94 96L341.33 43.30L298.66 192L448 149.33L394.02 127.36zM405.33 320H106.66V85.33H286.08L298.02 42.66H106.66A42.66 42.66 0 0 0 64 85.33V384C64 407.46 83.2 426.66 106.66 426.66H128V469.33H170.66V426.66H341.33V469.33H384V426.66H405.33A42.66 42.66 0 0 0 448 384V193.06L405.33 205.86zM256 277.33V170.66H149.33V277.33zM256 277.33" />
      </SvgIcon>
    );
  })
);

CalendarCursor.displayName = 'CalendarCursor';

export { CalendarCursor };
export type { IconComponentProps } from '../types';
