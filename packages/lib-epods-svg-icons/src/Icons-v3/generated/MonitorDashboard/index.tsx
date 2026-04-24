/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MonitorDashboard = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MonitorDashboardIcon" ref={ref} {...props}>
        <path d="M448 170.66V426.66H64V170.66zM448 469.33A42.66 42.66 0 0 0 490.66 426.66V170.66A42.66 42.66 0 0 0 448 128H298.66V85.33H341.33V42.66H170.66V85.33H213.33V128H64A42.66 42.66 0 0 0 21.33 170.66V426.66C21.33 450.13 40.53 469.33 64 469.33zM106.66 384H298.66V277.33H106.66zM320 384H405.33V341.33H320zM405.33 320V213.33H320V320zM106.66 256H192V213.33H106.66zM213.33 256H298.66V213.33H213.33zM213.33 256" />
      </SvgIcon>
    );
  })
);

MonitorDashboard.displayName = 'MonitorDashboard';

export { MonitorDashboard };
export type { IconComponentProps } from '../types';
