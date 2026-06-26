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
        <path d="M315.94 226.13L382.93 158.93L427.09 203.09V84.90H308.90L353.06 129.06L286.08 196.05zM308.90 427.09H427.09V308.90L382.93 353.06L115.2 84.90L85.33 115.2L352.85 382.93zM225.92 316.16L196.26 285.86L85.33 396.8L114.77 426.66zM225.92 316.16" />
      </SvgIcon>
    );
  })
);

Shuffle.displayName = 'Shuffle';

export { Shuffle };
export type { IconComponentProps } from '../types';
