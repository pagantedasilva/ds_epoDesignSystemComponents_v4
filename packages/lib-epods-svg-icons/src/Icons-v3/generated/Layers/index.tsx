/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Layers = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LayersIcon" ref={ref} {...props}>
        <path d="M256 171.09L64 320L256 468.90L448 320zM256 116.05L413.01 238.93L448 212.05L256 62.93L64 212.05L98.98 238.93zM256 116.05" />
      </SvgIcon>
    );
  })
);

Layers.displayName = 'Layers';

export { Layers };
export type { IconComponentProps } from '../types';
