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
        <path d="M256 161.17L64 310.08L256 458.98L448 310.08zM256 106.13L413.01 229.01L448 202.13L256 53.01L64 202.13L98.98 229.01zM256 106.13" />
      </SvgIcon>
    );
  })
);

Layers.displayName = 'Layers';

export { Layers };
export type { IconComponentProps } from '../types';
