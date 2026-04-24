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
        <path d="M298.12 235.20H330.12V175.04L382.18 144.96L366.18 117.23L298.12 156.27zM383.46 341.87H84.79V107.20H184.42A149.33 149.33 0 0 0 383.46 306.24zM84.79 64.53A42.66 42.66 0 0 0 42.12 107.20V405.87C42.12 429.33 61.32 448.53 84.79 448.53H106.12V491.20H148.79V448.53H319.46V491.20H362.12V448.53H383.46A42.66 42.66 0 0 0 426.12 405.87V275.73A149.33 149.33 0 0 0 214.92 64.53zM319.46 274.67A103.46 103.46 0 1 1 319.46 67.73A103.46 103.46 0 0 1 319.46 274.67M319.46 274.67" />
      </SvgIcon>
    );
  })
);

CalendarClock.displayName = 'CalendarClock';

export { CalendarClock };
export type { IconComponentProps } from '../types';
