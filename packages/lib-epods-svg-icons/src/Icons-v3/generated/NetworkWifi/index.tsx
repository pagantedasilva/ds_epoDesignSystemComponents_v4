/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NetworkWifi = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NetworkWifiIcon" ref={ref} {...props}>
        <path d="M436.26 278.61L436.90 277.97L256 53.97L75.09 277.97L75.73 278.61L8.10 363.09C17.92 369.92 113.06 448 256 448S494.08 369.92 504.10 363.09zM436.26 278.61" />
      </SvgIcon>
    );
  })
);

NetworkWifi.displayName = 'NetworkWifi';

export { NetworkWifi };
export type { IconComponentProps } from '../types';
