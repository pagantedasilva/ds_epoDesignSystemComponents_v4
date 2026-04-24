/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Cross = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CrossIcon" ref={ref} {...props}>
        <path d="M224 469.33H288V341.33H405.33V277.33H288V42.66H224V277.33H106.66V341.33H224zM224 469.33" />
      </SvgIcon>
    );
  })
);

Cross.displayName = 'Cross';

export { Cross };
export type { IconComponentProps } from '../types';
