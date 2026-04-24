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
        <path d="M427.09 202.45V330.45H363.09V288.64H320V330.45H192V288.64H148.90V330.45H84.90V202.45zM427.09 96.64V138.45H84.90V96.64zM192 416.64V373.54H320V416.64zM427.09 373.54C450.98 373.54 468.90 354.34 468.90 330.45V96.64C468.90 72.53 450.98 53.54 427.09 53.54H84.90C61.01 53.54 43.09 72.74 43.09 96.64V330.45C43.09 354.56 61.01 373.54 84.90 373.54H148.90V416.64C148.90 440.53 168.10 458.45 192 458.45H320C344.10 458.45 363.09 440.53 363.09 416.64V373.54zM427.09 373.54" />
      </SvgIcon>
    );
  })
);

CardTravel.displayName = 'CardTravel';

export { CardTravel };
export type { IconComponentProps } from '../types';
