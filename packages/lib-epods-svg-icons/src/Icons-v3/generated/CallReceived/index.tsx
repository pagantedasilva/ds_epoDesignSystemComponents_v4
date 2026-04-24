/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CallReceived = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CallReceivedIcon" ref={ref} {...props}>
        <path d="M416 385.70L167.89 138.02H308.90V96.21H96V308.90H137.81V168.10L385.92 415.78zM416 385.70" />
      </SvgIcon>
    );
  })
);

CallReceived.displayName = 'CallReceived';

export { CallReceived };
export type { IconComponentProps } from '../types';
