/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Dashboard = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DashboardIcon" ref={ref} {...props}>
        <path d="M276.90 448H448V320H276.90zM276.90 64V276.90H448V64zM64 64V192H235.09V64zM64 235.09V448H235.09V235.09zM64 235.09" />
      </SvgIcon>
    );
  })
);

Dashboard.displayName = 'Dashboard';

export { Dashboard };
export type { IconComponentProps } from '../types';
