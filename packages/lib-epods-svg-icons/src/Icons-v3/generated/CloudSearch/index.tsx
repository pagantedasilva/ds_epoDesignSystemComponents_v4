/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CloudSearch = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CloudSearchIcon" ref={ref} {...props}>
        <path d="M330.66 256A95.57 95.57 0 0 0 411.73 108.80L477.86 42.66L448.00 12.80L381.44 78.50A95.78 95.78 0 0 0 234.66 160C234.66 213.33 277.33 256 330.66 256M330.66 213.33A53.33 53.33 0 1 1 330.66 106.66A53.33 53.33 0 0 1 330.66 213.33M412.8 340.69A106.45 106.45 0 0 0 469.33 149.33V160A138.66 138.66 0 1 1 195.62 128H128A128 128 0 0 0 114.13 383.36A160 160 0 0 0 412.8 340.69M412.8 340.69" />
      </SvgIcon>
    );
  })
);

CloudSearch.displayName = 'CloudSearch';

export { CloudSearch };
export type { IconComponentProps } from '../types';
