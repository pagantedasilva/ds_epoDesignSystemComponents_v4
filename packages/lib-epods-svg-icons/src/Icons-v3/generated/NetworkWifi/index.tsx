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
        <path d="M436.16 283.62L436.8 282.98L255.89 58.98L74.98 282.98L75.62 283.62L8 368.10C17.81 374.93 112.96 453.01 255.89 453.01S493.97 374.93 504 368.10zM436.16 283.62" />
      </SvgIcon>
    );
  })
);

NetworkWifi.displayName = 'NetworkWifi';

export { NetworkWifi };
export type { IconComponentProps } from '../types';
