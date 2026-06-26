/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CallMissedOutgoing = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CallMissedOutgoingIcon" ref={ref} {...props}>
        <path d="M64 332.8L93.86 363.09L256 200.96L375.04 320H276.90V363.09H448V192H404.90V290.13L256 140.80zM64 332.8" />
      </SvgIcon>
    );
  })
);

CallMissedOutgoing.displayName = 'CallMissedOutgoing';

export { CallMissedOutgoing };
export type { IconComponentProps } from '../types';
