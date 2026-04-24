/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const StackedNoti = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StackedNotiIcon" ref={ref} {...props}>
        <path d="M426.66 170.66H170.66A42.66 42.66 0 0 1 128 128V85.33C128 61.86 147.2 42.66 170.66 42.66H426.66A42.66 42.66 0 0 1 469.33 85.33V128A42.66 42.66 0 0 1 426.66 170.66M426.66 85.33H170.66V128H426.66zM384 234.66V277.33A42.66 42.66 0 0 1 341.33 320H85.33A42.66 42.66 0 0 1 42.66 277.33V234.66C42.66 211.20 61.86 192 85.33 192H341.33A42.66 42.66 0 0 1 384 234.66M128 234.66H85.33V277.33H128zM85.33 341.33H341.33A42.66 42.66 0 0 1 384 384V426.66A42.66 42.66 0 0 1 341.33 469.33H85.33A42.66 42.66 0 0 1 42.66 426.66V384C42.66 360.53 61.86 341.33 85.33 341.33M85.33 426.66H128V384H85.33zM85.33 426.66" />
      </SvgIcon>
    );
  })
);

StackedNoti.displayName = 'StackedNoti';

export { StackedNoti };
export type { IconComponentProps } from '../types';
