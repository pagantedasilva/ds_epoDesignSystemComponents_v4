/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FileChart = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FileChartIcon" ref={ref} {...props}>
        <path d="M277.33 320H394.66L277.33 437.33zM128 469.33H298.66L426.66 341.33V85.33A42.66 42.66 0 0 0 384 42.66H128A42.66 42.66 0 0 0 85.33 85.33V426.66C85.33 450.13 104.53 469.33 128 469.33M149.33 85.33H192V213.33H149.33zM234.66 85.33H277.33V256H234.66zM320 85.33H362.66V170.66H320zM320 85.33" />
      </SvgIcon>
    );
  })
);

FileChart.displayName = 'FileChart';

export { FileChart };
export type { IconComponentProps } from '../types';
