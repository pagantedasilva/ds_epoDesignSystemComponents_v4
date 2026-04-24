/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Remove = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RemoveIcon" ref={ref} {...props}>
        <path d="M404.90 235.09H107.09V276.90H404.90zM404.90 235.09" />
      </SvgIcon>
    );
  })
);

Remove.displayName = 'Remove';

export { Remove };
export type { IconComponentProps } from '../types';
