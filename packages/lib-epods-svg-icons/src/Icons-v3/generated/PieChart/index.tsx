/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PieChart = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PieChartIcon" ref={ref} {...props}>
        <path d="M279.92 233.92H470.86A213.33 213.33 0 0 0 279.92 42.98zM279.92 468.80A213.33 213.33 0 0 0 470.86 277.86H279.92zM237.04 468.80V42.98A213.76 213.76 0 0 0 237.04 469.01M237.04 469.01" />
      </SvgIcon>
    );
  })
);

PieChart.displayName = 'PieChart';

export { PieChart };
export type { IconComponentProps } from '../types';
