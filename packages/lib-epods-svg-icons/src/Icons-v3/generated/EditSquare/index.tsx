/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EditSquare = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EditSquareIcon" ref={ref} {...props}>
        <path d="M164.26 315.94A42.66 42.66 0 0 1 151.89 285.86V152.53H285.01A42.66 42.66 0 0 1 315.30 165.12L448 297.81V106.66A42.66 42.66 0 0 0 405.33 64H106.66A42.66 42.66 0 0 0 64 106.66V405.33C64 428.8 83.2 448 106.66 448H296.53zM393.81 484.69A42.66 42.66 0 0 0 450.98 481.92L481.06 451.62L484.05 448.42A42.66 42.66 0 0 0 484.05 394.45L481.06 391.25L285.01 195.20H194.56V285.86L390.82 481.92zM237.22 268.16V237.86H267.52L382.72 353.06L352.42 383.36z" />
      </SvgIcon>
    );
  })
);

EditSquare.displayName = 'EditSquare';

export { EditSquare };
export type { IconComponentProps } from '../types';
