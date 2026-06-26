/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Notifications = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NotificationsIcon" ref={ref} {...props}>
        <path d="M384 171.09L427.09 128V107.09H84.90V128L128 171.09V276.90C128 343.04 162.98 397.01 224 411.94V426.88C224 445.01 238.08 458.88 256 458.88S288 445.01 288 426.88V411.94C349.01 397.01 384 341.97 384 276.90zM256 43.09A42.66 42.66 0 0 0 212.90 84.90H299.09C299.09 62.08 279.04 43.09 256 43.09M256 43.09" />
      </SvgIcon>
    );
  })
);

Notifications.displayName = 'Notifications';

export { Notifications };
export type { IconComponentProps } from '../types';
