/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DeleteSweep = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeleteSweepIcon" ref={ref} {...props}>
        <path d="M299.09 404.90V363.09H43.09V404.90H107.09L128 427.09H212.90L235.09 404.90zM64 128V340.90H276.90V128C276.90 104.96 257.92 84.90 235.09 84.90H107.09A43.94 43.94 0 0 0 64 128M320 256H448V212.90H320zM320 340.90H468.90V299.09H320zM320 171.09H404.90V128H320zM320 171.09" />
      </SvgIcon>
    );
  })
);

DeleteSweep.displayName = 'DeleteSweep';

export { DeleteSweep };
export type { IconComponentProps } from '../types';
