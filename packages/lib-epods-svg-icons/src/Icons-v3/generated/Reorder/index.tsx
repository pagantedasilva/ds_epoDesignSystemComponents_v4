/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Reorder = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ReorderIcon" ref={ref} {...props}>
        <path d="M64 404.90H448V363.09H64zM64 276.90V320H448V276.90zM64 107.09V148.90H448V107.09zM64 192V235.09H448V192zM64 192" />
      </SvgIcon>
    );
  })
);

Reorder.displayName = 'Reorder';

export { Reorder };
export type { IconComponentProps } from '../types';
