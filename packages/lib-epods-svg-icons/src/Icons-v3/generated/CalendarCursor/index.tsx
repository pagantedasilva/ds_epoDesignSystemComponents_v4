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
        <path d="M455.46 65.6L425.38 35.52L356.48 103.14L333.86 50.45L291.2 199.14L440.53 156.48L386.56 134.50zM397.86 327.14H99.2V92.48H278.61L290.56 49.81H99.2A42.66 42.66 0 0 0 56.53 92.48V391.14C56.53 414.61 75.73 433.81 99.2 433.81H120.53V476.48H163.2V433.81H333.86V476.48H376.53V433.81H397.86A42.66 42.66 0 0 0 440.53 391.14V200.21L397.86 213.01zM248.53 284.48V177.81H141.86V284.48zM248.53 284.48" />
      </SvgIcon>
    );
  })
);

CalendarCursor.displayName = 'CalendarCursor';

export { CalendarCursor };
export type { IconComponentProps } from '../types';
