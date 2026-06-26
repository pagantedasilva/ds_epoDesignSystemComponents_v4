/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CallMissed = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CallMissedIcon" ref={ref} {...props}>
        <path d="M418.13 363.09L448 332.8L256 140.80L107.09 289.70V192H64V363.09H235.09V320H136.96L256 200.96zM418.13 363.09" />
      </SvgIcon>
    );
  })
);

CallMissed.displayName = 'CallMissed';

export { CallMissed };
export type { IconComponentProps } from '../types';
