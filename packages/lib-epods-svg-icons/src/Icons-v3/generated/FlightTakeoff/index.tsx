/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FlightTakeoff = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FlightTakeoffIcon" ref={ref} {...props}>
        <path d="M471.04 305.92C475.09 288.85 465.06 272 448 267.09L241.92 212.05L128.85 182.18L94.93 171.94L39.04 267.94L69.97 276.05L112 244.05L218.02 272L129.92 424.96L171.09 436.05L318.08 299.09L432 328.96C449.06 334.08 466.98 322.98 471.04 305.92M52.90 107.09H459.09V64H52.90zM52.90 107.09" />
      </SvgIcon>
    );
  })
);

FlightTakeoff.displayName = 'FlightTakeoff';

export { FlightTakeoff };
export type { IconComponentProps } from '../types';
