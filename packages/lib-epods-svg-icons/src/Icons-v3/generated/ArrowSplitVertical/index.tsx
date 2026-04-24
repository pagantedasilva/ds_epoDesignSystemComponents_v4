/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowSplitVertical = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowSplitVerticalIcon" ref={ref} {...props}>
        <path d="M384 170.66V234.66H320V42.66H277.33V469.33H320V277.33H384V341.33L469.33 256zM42.66 256L128 170.66V234.66H192V42.66H234.66V469.33H192V277.33H128V341.33zM42.66 256" />
      </SvgIcon>
    );
  })
);

ArrowSplitVertical.displayName = 'ArrowSplitVertical';

export { ArrowSplitVertical };
export type { IconComponentProps } from '../types';
