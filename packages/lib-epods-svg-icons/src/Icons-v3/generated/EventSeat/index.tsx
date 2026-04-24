/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EventSeat = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EventSeatIcon" ref={ref} {...props}>
        <path d="M363.09 235.09H148.90V404.90C148.90 427.94 168.96 448 192 448H320C343.04 448 363.09 427.94 363.09 404.90zM43.09 299.09H107.09V235.09H43.09zM404.90 299.09H468.90V235.09H404.90zM84.90 64V192H427.09V64H363.09V128H148.90V64zM84.90 64" />
      </SvgIcon>
    );
  })
);

EventSeat.displayName = 'EventSeat';

export { EventSeat };
export type { IconComponentProps } from '../types';
