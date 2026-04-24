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
        <path d="M255.89 58.98L8 368.10C17.81 374.93 112.96 453.01 255.89 453.01S493.97 374.93 504 368.10zM255.89 58.98" />
      </SvgIcon>
    );
  })
);

SignalWifi4Bar.displayName = 'SignalWifi4Bar';

export { SignalWifi4Bar };
export type { IconComponentProps } from '../types';
