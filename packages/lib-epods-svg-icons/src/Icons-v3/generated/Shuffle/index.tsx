/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Shuffle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ShuffleIcon" ref={ref} {...props}>
        <path d="M315.73 226.13L382.72 158.93L426.88 203.09V84.90H308.69L352.85 129.06L285.86 196.05zM308.69 427.09H426.88V308.90L382.72 353.06L114.98 84.90L85.12 115.2L352.64 382.93zM225.70 316.16L196.05 285.86L85.12 396.8L114.56 426.66zM225.70 316.16" />
      </SvgIcon>
    );
  })
);

Shuffle.displayName = 'Shuffle';

export { Shuffle };
export type { IconComponentProps } from '../types';
