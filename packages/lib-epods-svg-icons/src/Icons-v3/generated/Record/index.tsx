/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Record = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RecordIcon" ref={ref} {...props}>
        <path d="M256 469.33A213.33 213.33 0 1 1 256 42.66A213.33 213.33 0 0 1 256 469.33M256 85.33A170.66 170.66 0 1 0 256 426.66A170.66 170.66 0 0 0 256 85.33M362.66 256A106.66 106.66 0 1 0 149.33 256A106.66 106.66 0 0 0 362.66 256M362.66 256" />
      </SvgIcon>
    );
  })
);

Record.displayName = 'Record';

export { Record };
export type { IconComponentProps } from '../types';
