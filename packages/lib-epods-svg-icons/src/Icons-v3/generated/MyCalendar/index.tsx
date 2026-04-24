/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MyCalendar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MyCalendarIcon" ref={ref} {...props}>
        <path d="M411.09 430.50H391.89V469.33H353.06V430.50H158.93V469.33H120.32V430.50H100.90C79.57 430.50 62.08 413.01 62.08 391.68V81.49C62.08 60.16 79.57 42.66 100.90 42.66H411.09C432.42 42.66 449.92 60.16 449.92 81.49V391.68C449.92 413.01 432.42 430.50 411.09 430.50M411.09 81.49H100.90V333.65H411.09zM256 273.70Q244.90 273.70 234.66 267.94A42.66 42.66 0 0 1 213.33 231.04Q213.33 219.94 219.09 209.92A42.66 42.66 0 0 1 256 188.58Q267.09 188.58 277.33 194.34A42.66 42.66 0 0 1 298.66 231.04Q298.66 242.34 292.90 252.37T277.12 267.94T256 273.70M371.41 113.06V106.66Q371.41 122.66 350.08 135.68A149.33 149.33 0 0 1 303.14 153.17Q277.12 159.14 256 159.14Q234.66 159.14 209.06 153.17A149.33 149.33 0 0 1 161.92 135.68Q140.58 122.66 140.58 106.66V113.06zM371.41 113.06" />
      </SvgIcon>
    );
  })
);

MyCalendar.displayName = 'MyCalendar';

export { MyCalendar };
export type { IconComponentProps } from '../types';
