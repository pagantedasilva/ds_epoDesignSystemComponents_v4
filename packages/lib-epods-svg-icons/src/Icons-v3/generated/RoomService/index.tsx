/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const RoomService = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RoomServiceIcon" ref={ref} {...props}>
        <path d="M295.04 346.02A192 192 0 0 0 448 171.09H64A192 192 0 0 0 216.96 346.02A42.66 42.66 0 0 0 212.90 363.09A43.09 43.09 0 0 0 298.88 363.09C298.88 356.90 296.96 350.93 295.04 346.02M43.09 148.90H468.90V107.09H43.09zM43.09 148.90" />
      </SvgIcon>
    );
  })
);

RoomService.displayName = 'RoomService';

export { RoomService };
export type { IconComponentProps } from '../types';
