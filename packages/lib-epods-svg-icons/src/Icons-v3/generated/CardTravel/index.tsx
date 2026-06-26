/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CardTravel = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CardTravelIcon" ref={ref} {...props}>
        <path d="M427.09 212.90V340.90H363.09V299.09H320V340.90H192V299.09H148.90V340.90H84.90V212.90zM427.09 107.09V148.90H84.90V107.09zM192 427.09V384H320V427.09zM427.09 384C450.98 384 468.90 364.8 468.90 340.90V107.09C468.90 82.98 450.98 64 427.09 64H84.90C61.01 64 43.09 83.2 43.09 107.09V340.90C43.09 365.01 61.01 384 84.90 384H148.90V427.09C148.90 450.98 168.10 468.90 192 468.90H320C344.10 468.90 363.09 450.98 363.09 427.09V384zM427.09 384" />
      </SvgIcon>
    );
  })
);

CardTravel.displayName = 'CardTravel';

export { CardTravel };
export type { IconComponentProps } from '../types';
