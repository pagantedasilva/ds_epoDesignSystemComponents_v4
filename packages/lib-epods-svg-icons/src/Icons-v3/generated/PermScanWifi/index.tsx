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
        <path d="M235.09 351.35H276.90V394.45H235.09zM276.90 181.54V309.54H235.09V181.54zM256 458.45C363.94 458.45 445.01 418.34 512 367.35L256 53.54L0 368.42A405.33 405.33 0 0 0 256 458.45M256 458.45" />
      </SvgIcon>
    );
  })
);

PermScanWifi.displayName = 'PermScanWifi';

export { PermScanWifi };
export type { IconComponentProps } from '../types';
