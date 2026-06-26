/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Alarm = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AlarmIcon" ref={ref} {...props}>
        <path d="M256 84.90C339.2 84.90 404.90 151.89 404.90 235.09S339.2 384 256 384S107.09 317.86 107.09 235.09C107.09 151.89 173.01 84.90 256 84.90M256 427.09A192 192 0 1 0 256 43.09A192 192 0 0 0 256 427.09M267.09 340.90V228.90L352 178.98L336 152.96L235.09 212.90V340.90zM168.10 439.89L69.97 357.97L43.09 389.97L140.8 471.89zM468.90 389.97L442.02 356.90L343.89 440.10L370.98 472.10zM468.90 389.97" />
      </SvgIcon>
    );
  })
);

Alarm.displayName = 'Alarm';

export { Alarm };
export type { IconComponentProps } from '../types';
