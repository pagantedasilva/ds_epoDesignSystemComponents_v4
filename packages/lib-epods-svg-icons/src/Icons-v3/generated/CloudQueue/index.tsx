/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CloudQueue = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CloudQueueIcon" ref={ref} {...props}>
        <path d="M404.90 128C439.89 128 468.90 157.01 468.90 192S439.89 256 404.90 256H372.90V267.09A117.33 117.33 0 0 1 142.93 299.09H128A85.33 85.33 0 0 1 43.09 212.90C43.09 165.97 81.06 128 128 128zM413.01 298.02A106.66 106.66 0 0 0 404.90 84.90H128A127.57 127.57 0 0 0 113.92 340.05A160 160 0 0 0 413.01 298.02M413.01 298.02" />
      </SvgIcon>
    );
  })
);

CloudQueue.displayName = 'CloudQueue';

export { CloudQueue };
export type { IconComponentProps } from '../types';
