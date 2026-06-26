/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Pending = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PendingIcon" ref={ref} {...props}>
        <path d="M174.29 379.09H258.77Q279.46 379.09 296.74 375.25Q314.45 371.41 327.04 362.24Q339.62 352.85 347.09 338.13T354.34 301.65Q354.34 280.96 347.09 265.38Q339.62 250.02 326.61 239.78A85.33 85.33 0 0 0 296.32 224.85Q279.25 220.16 258.77 220.16H218.66V128H174.29zM255.36 255.78Q310.82 255.78 310.61 301.65Q310.61 325.33 296.74 334.08A74.66 74.66 0 0 1 255.14 343.46H218.88V256zM255.36 255.78" />
      </SvgIcon>
    );
  })
);

Pending.displayName = 'Pending';

export { Pending };
export type { IconComponentProps } from '../types';
