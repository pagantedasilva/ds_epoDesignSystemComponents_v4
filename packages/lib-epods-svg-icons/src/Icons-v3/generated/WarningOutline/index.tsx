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
        <path d="M256 373.54L416.64 96H95.36zM256 458.66L21.33 53.33H490.66zM277.33 160H234.66V117.33H277.33zM277.33 288H234.66V202.66H277.33zM277.33 288" />
      </SvgIcon>
    );
  })
);

WarningOutline.displayName = 'WarningOutline';

export { WarningOutline };
export type { IconComponentProps } from '../types';
