/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LiveTv = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LiveTvIcon" ref={ref} {...props}>
        <path d="M192 299.09L340.90 212.90L192 128.00zM448 84.90V340.90H64V84.90zM448 384.00C471.04 384.00 491.09 364.80 491.09 340.90V84.90C491.09 62.08 471.04 43.09 448 43.09H64A42.66 42.66 0 0 0 20.90 84.90V340.90C20.90 365.01 40.96 384.00 64 384.00H226.13L155.73 453.97L170.66 468.90L256 384.00L340.90 468.90L355.84 453.97L286.29 384.00zM448 384.00" />
      </SvgIcon>
    );
  })
);

LiveTv.displayName = 'LiveTv';

export { LiveTv };
export type { IconComponentProps } from '../types';
