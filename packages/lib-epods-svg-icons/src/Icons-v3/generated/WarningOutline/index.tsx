/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WarningOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WarningOutlineIcon" ref={ref} {...props}>
        <path d="M256 384.21L416.64 106.66H95.36zM256 469.33L21.33 64H490.66zM277.33 170.66H234.66V128H277.33zM277.33 298.66H234.66V213.33H277.33zM277.33 298.66" />
      </SvgIcon>
    );
  })
);

WarningOutline.displayName = 'WarningOutline';

export { WarningOutline };
export type { IconComponentProps } from '../types';
