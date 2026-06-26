/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Timer = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TimerIcon" ref={ref} {...props}>
        <path d="M256 84.90C339.2 84.90 404.90 151.89 404.90 235.09S339.2 384 256 384S107.09 317.86 107.09 235.09C107.09 151.89 173.01 84.90 256 84.90M405.97 354.13A191.57 191.57 0 0 0 256 43.09A192 192 0 0 0 256 427.09C300.8 427.09 343.04 410.02 376.10 384L405.97 414.93Q422.61 401.49 435.83 385.06zM235.09 213.33V341.33H276.90V213.33zM320 490.88V448H192V491.09zM320 490.88" />
      </SvgIcon>
    );
  })
);

Timer.displayName = 'Timer';

export { Timer };
export type { IconComponentProps } from '../types';
