/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Schedule = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ScheduleIcon" ref={ref} {...props}>
        <path d="M267.09 363.09V251.09L363.09 193.91L347.09 167.03L235.09 235.09V363.09zM256 84.90C349.86 84.90 427.09 161.91 427.09 255.99S349.86 427.09 256 427.09S84.90 349.86 84.90 255.99S162.13 84.90 256 84.90M256 468.90A212.48 212.48 0 0 0 468.90 255.99A212.48 212.48 0 0 0 256 43.09A212.48 212.48 0 0 0 43.09 255.99A212.48 212.48 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Schedule.displayName = 'Schedule';

export { Schedule };
export type { IconComponentProps } from '../types';
