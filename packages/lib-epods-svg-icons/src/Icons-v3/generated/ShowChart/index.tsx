/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ShowChart = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShowChartIcon" ref={ref} {...props}>
        <path d="M75.09 117.97L43.09 149.97L203.09 309.97L288 224L439.04 394.02L468.90 364.16L287.99 160L203.09 245.97zM75.09 117.97" />
      </SvgIcon>
    );
  })
);

ShowChart.displayName = 'ShowChart';

export { ShowChart };
export type { IconComponentProps } from '../types';
