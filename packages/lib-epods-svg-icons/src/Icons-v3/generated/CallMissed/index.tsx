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
        <path d="M418.13 367.14L448 336.85L256 144.85L107.09 293.76V196.05H64V367.14H235.09V324.05H136.96L256 205.01zM418.13 367.14" />
      </SvgIcon>
    );
  })
);

CallMissed.displayName = 'CallMissed';

export { CallMissed };
export type { IconComponentProps } from '../types';
