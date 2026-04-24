/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DragHandle = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DragHandleIcon" ref={ref} {...props}>
        <path d="M84.90 192V235.09H427.09V192zM427.09 320V276.90H84.90V320zM427.09 320" />
      </SvgIcon>
    );
  })
);

DragHandle.displayName = 'DragHandle';

export { DragHandle };
export type { IconComponentProps } from '../types';
