/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const IncomingArrow = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="IncomingArrowIcon" ref={ref} {...props}>
        <path d="M339.2 405.33V362.66H384V149.33H339.2V106.66H426.66V405.33zM85.33 277.33H253.44L195.2 332.8L226.13 362.66L337.28 256L226.34 149.33L195.41 178.98L253.44 234.66H85.33zM85.33 277.33" />
      </SvgIcon>
    );
  })
);

IncomingArrow.displayName = 'IncomingArrow';

export { IncomingArrow };
export type { IconComponentProps } from '../types';
