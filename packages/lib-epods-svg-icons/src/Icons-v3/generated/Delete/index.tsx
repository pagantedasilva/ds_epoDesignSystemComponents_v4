/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Delete = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DeleteIcon" ref={ref} {...props}>
        <path d="M404.90 427.09V384H107.09V427.09H180.90L203.09 448H308.90L331.09 427.09zM128 107.09V363.09H384V107.09C384 84.05 363.94 64 340.90 64H171.09A43.94 43.94 0 0 0 128 107.09M128 107.09" />
      </SvgIcon>
    );
  })
);

Delete.displayName = 'Delete';

export { Delete };
export type { IconComponentProps } from '../types';
