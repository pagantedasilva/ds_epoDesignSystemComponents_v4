/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PermScanWifi = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PermScanWifiIcon" ref={ref} {...props}>
        <path d="M235.09 340.90H276.90V384H235.09zM276.90 171.09V299.09H235.09V171.09zM256 448C363.94 448 445.01 407.89 512 356.90L256 43.09L0 357.97A405.33 405.33 0 0 0 256 448M256 448" />
      </SvgIcon>
    );
  })
);

PermScanWifi.displayName = 'PermScanWifi';

export { PermScanWifi };
export type { IconComponentProps } from '../types';
