/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DeleteOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeleteOutlineIcon" ref={ref} {...props}>
        <path d="M128 106.66A42.66 42.66 0 0 1 170.66 64H341.33A42.66 42.66 0 0 1 384 106.66V362.66H128zM170.66 320H341.33V106.66H170.66zM330.66 426.66L309.33 448H202.66L181.33 426.66H106.66V384H405.33V426.66zM330.66 426.66" />
      </SvgIcon>
    );
  })
);

DeleteOutline.displayName = 'DeleteOutline';

export { DeleteOutline };
export type { IconComponentProps } from '../types';
