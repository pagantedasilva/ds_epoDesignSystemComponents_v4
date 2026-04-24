/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowExpandRight = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowExpandRightIcon" ref={ref} {...props}>
        <path d="M85.33 469.33H42.66V42.66H85.33V234.66H387.62L270.29 117.33L300.16 87.04L469.33 256L300.37 424.96L270.50 394.66L387.84 277.33H85.33zM85.33 469.33" />
      </SvgIcon>
    );
  })
);

ArrowExpandRight.displayName = 'ArrowExpandRight';

export { ArrowExpandRight };
export type { IconComponentProps } from '../types';
