/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Stamp = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StampIcon" ref={ref} {...props}>
        <path d="M256 448A64 64 0 0 1 192 384C192 320 298.66 234.66 128 234.66A42.66 42.66 0 0 1 85.33 192V149.33H426.66V192A42.66 42.66 0 0 1 384 234.66C213.33 234.66 320 320 320 384C320 426.66 291.41 448 256 448M128 106.66V64H384V106.66z" />
      </SvgIcon>
    );
  })
);

Stamp.displayName = 'Stamp';

export { Stamp };
export type { IconComponentProps } from '../types';
