/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NetworkCell = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NetworkCellIcon" ref={ref} {...props}>
        <path d="M468.90 43.09H43.09L468.90 468.90zM468.90 43.09" />
      </SvgIcon>
    );
  })
);

NetworkCell.displayName = 'NetworkCell';

export { NetworkCell };
export type { IconComponentProps } from '../types';
