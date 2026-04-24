/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LineTool = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LineToolIcon" ref={ref} {...props}>
        <path d="M438.70 436.47A32.64 32.64 0 1 1 392.83 390.60A32.64 32.64 0 0 1 438.70 436.68M390.70 357.96L152.41 119.67L121.90 150.18L360.19 388.47zM73.90 117.54A32.42 32.42 0 1 0 119.98 71.46A32.64 32.64 0 0 0 73.90 117.54M73.90 117.54" />
      </SvgIcon>
    );
  })
);

LineTool.displayName = 'LineTool';

export { LineTool };
export type { IconComponentProps } from '../types';
