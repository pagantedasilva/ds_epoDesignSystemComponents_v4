/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DockRight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DockRightIcon" ref={ref} {...props}>
        <path d="M426.66 426.66H85.33A42.66 42.66 0 0 1 42.66 384V128C42.66 104.53 61.86 85.33 85.33 85.33H426.66A42.66 42.66 0 0 1 469.33 128V384A42.66 42.66 0 0 1 426.66 426.66M320 128H85.33V384H320zM320 128" />
      </SvgIcon>
    );
  })
);

DockRight.displayName = 'DockRight';

export { DockRight };
export type { IconComponentProps } from '../types';
