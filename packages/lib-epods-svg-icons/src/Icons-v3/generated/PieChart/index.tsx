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
        <path d="M277.97 234.02H468.90A213.33 213.33 0 0 0 277.97 43.09zM277.97 468.90A213.33 213.33 0 0 0 468.90 277.97H277.97zM235.09 468.90V43.09A213.76 213.76 0 0 0 235.09 469.11M235.09 469.11" />
      </SvgIcon>
    );
  })
);

PieChart.displayName = 'PieChart';

export { PieChart };
export type { IconComponentProps } from '../types';
