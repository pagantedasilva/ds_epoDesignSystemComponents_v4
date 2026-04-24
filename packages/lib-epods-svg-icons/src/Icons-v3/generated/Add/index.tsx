/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Add = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddIcon" ref={ref} {...props}>
        <path d="M404.90 235.09H276.90V107.09H235.09V235.09H107.09V276.90H235.09V404.90H276.90V276.90H404.90zM404.90 235.09" />
      </SvgIcon>
    );
  })
);

Add.displayName = 'Add';

export { Add };
export type { IconComponentProps } from '../types';
