/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CallMade = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CallMadeIcon" ref={ref} {...props}>
        <path d="M192 404.90H404.90V192H363.09V332.8L114.98 85.12L85.33 115.2L332.8 363.09H192zM192 404.90" />
      </SvgIcon>
    );
  })
);

CallMade.displayName = 'CallMade';

export { CallMade };
export type { IconComponentProps } from '../types';
