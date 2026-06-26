/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Redo = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RedoIcon" ref={ref} {...props}>
        <path d="M392.96 285.86L468.90 363.09V171.09H276.90L354.98 247.89A170.66 170.66 0 0 1 82.98 171.09L33.06 187.09A223.36 223.36 0 0 0 392.96 286.08M392.96 286.08" />
      </SvgIcon>
    );
  })
);

Redo.displayName = 'Redo';

export { Redo };
export type { IconComponentProps } from '../types';
