/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SignalWifi4Bar = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SignalWifi4BarIcon" ref={ref} {...props}>
        <path d="M256 53.97L8.10 363.09C17.92 369.92 113.06 448 256 448S494.08 369.92 504.10 363.09zM256 53.97" />
      </SvgIcon>
    );
  })
);

SignalWifi4Bar.displayName = 'SignalWifi4Bar';

export { SignalWifi4Bar };
export type { IconComponentProps } from '../types';
