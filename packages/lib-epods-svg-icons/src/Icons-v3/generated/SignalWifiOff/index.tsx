/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SignalWifiOff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SignalWifiOffIcon" ref={ref} {...props}>
        <path d="M69.97 481.06C192.42 358.4 315.30 236.58 436.90 113.06L410.02 85.97L338.98 157.01L256 53.97L8.10 363.09C13.01 366.93 40.10 388.90 85.97 410.02L43.09 453.97zM504.10 363.09L388.05 218.02L167.04 437.97C193.92 443.94 224 448 256 448C398.93 448 494.08 369.92 504.10 363.09M504.10 363.09" />
      </SvgIcon>
    );
  })
);

SignalWifiOff.displayName = 'SignalWifiOff';

export { SignalWifiOff };
export type { IconComponentProps } from '../types';
