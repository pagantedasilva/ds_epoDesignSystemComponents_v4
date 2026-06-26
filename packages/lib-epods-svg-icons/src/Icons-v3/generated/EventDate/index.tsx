/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EventDate = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EventDateIcon" ref={ref} {...props}>
        <path d="M404.90 85.76V319.57H107.09V85.76zM340.90 469.76H384V426.66H404.90Q421.97 426.66 434.98 413.86Q447.78 400.64 448 383.57V85.76Q448 68.69 435.2 55.68Q421.97 42.88 404.90 42.66H107.09Q88.96 42.66 76.58 55.25Q63.78 67.62 64 85.76V383.57Q64 400.64 76.58 413.65Q88.96 426.66 107.09 426.66H128V469.76H171.09V426.66H340.90zM363.09 234.66V127.57H256V234.66zM363.09 234.66" />
      </SvgIcon>
    );
  })
);

EventDate.displayName = 'EventDate';

export { EventDate };
export type { IconComponentProps } from '../types';
