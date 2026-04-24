/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Room = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RoomIcon" ref={ref} {...props}>
        <path d="M256 267.09A53.33 53.33 0 0 1 308.90 320A53.33 53.33 0 0 1 256 372.90A53.33 53.33 0 0 1 203.09 320A53.33 53.33 0 0 1 256 267.09M256 468.90C339.2 468.90 404.90 402.98 404.90 320C404.90 208 256 43.09 256 43.09S107.09 208 107.09 320C107.09 403.20 173.01 468.90 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

Room.displayName = 'Room';

export { Room };
export type { IconComponentProps } from '../types';
