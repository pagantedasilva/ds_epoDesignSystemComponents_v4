/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HourglassFull = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HourglassFullIcon" ref={ref} {...props}>
        <path d="M128 468.90H384V340.90L299.09 256L384 171.09V43.09H128V171.09L212.90 256L128 340.90zM128 468.90" />
      </SvgIcon>
    );
  })
);

HourglassFull.displayName = 'HourglassFull';

export { HourglassFull };
export type { IconComponentProps } from '../types';
