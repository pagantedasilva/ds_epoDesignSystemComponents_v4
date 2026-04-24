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
        <path d="M64 336.85L93.86 367.14L256 205.01L375.04 324.05H276.90V367.14H448V196.05H404.90V294.18L256 144.85zM64 336.85" />
      </SvgIcon>
    );
  })
);

CallMissedOutgoing.displayName = 'CallMissedOutgoing';

export { CallMissedOutgoing };
export type { IconComponentProps } from '../types';
