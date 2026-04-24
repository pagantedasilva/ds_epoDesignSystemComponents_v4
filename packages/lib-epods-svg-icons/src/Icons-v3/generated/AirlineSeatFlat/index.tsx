/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AirlineSeatFlat = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AirlineSeatFlatIcon" ref={ref} {...props}>
        <path d="M152.26 264.21A63.36 63.36 0 0 0 62.24 263.36A63.36 63.36 0 0 0 61.17 353.38A63.36 63.36 0 0 0 151.20 354.24A63.36 63.36 0 0 0 152.05 264.42M43.04 223.46H468.85V181.65H340.85V138.34H171.25V181.44H43.25zM468.85 287.46V245.65H192.16V373.65H384.16C431.09 373.65 469.06 334.61 469.06 287.46M469.06 287.46" />
      </SvgIcon>
    );
  })
);

AirlineSeatFlat.displayName = 'AirlineSeatFlat';

export { AirlineSeatFlat };
export type { IconComponentProps } from '../types';
