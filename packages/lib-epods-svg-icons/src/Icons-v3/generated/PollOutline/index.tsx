/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PollOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PollOutlineIcon" ref={ref} {...props}>
        <path d="M192 149.33H149.33V298.66H192zM277.33 149.33H234.66V362.66H277.33zM362.66 149.33H320V234.66H362.66zM416 104.53H96V405.33H416zM416 448H96A42.66 42.66 0 0 1 53.33 405.33V106.66C53.33 83.2 72.53 64 96 64H416A42.66 42.66 0 0 1 458.66 106.66V405.33A42.66 42.66 0 0 1 416 448M416 448" />
      </SvgIcon>
    );
  })
);

PollOutline.displayName = 'PollOutline';

export { PollOutline };
export type { IconComponentProps } from '../types';
