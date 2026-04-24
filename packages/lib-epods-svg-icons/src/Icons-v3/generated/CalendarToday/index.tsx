/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CalendarToday = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CalendarTodayIcon" ref={ref} {...props}>
        <path d="M411.09 430.50H391.89V469.33H353.06V430.50H158.93V469.33H120.32V430.50H100.90C79.57 430.50 62.08 413.01 62.08 391.68V81.49C62.08 60.16 79.57 42.66 100.90 42.66H411.09C432.42 42.66 449.92 60.16 449.92 81.49V391.68C449.92 413.01 432.42 430.50 411.09 430.50M411.09 81.49H100.90V333.65H411.09zM411.09 81.49" />
      </SvgIcon>
    );
  })
);

CalendarToday.displayName = 'CalendarToday';

export { CalendarToday };
export type { IconComponentProps } from '../types';
