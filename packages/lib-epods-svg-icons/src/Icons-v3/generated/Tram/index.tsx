/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Tram = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TramIcon" ref={ref} {...props}>
        <path d="M363.09 212.90V320H148.90V212.90zM256 116.90C273.92 116.90 288 130.98 288 148.90C288 167.04 273.92 180.90 256 180.90S224 167.04 224 148.90C224 130.98 238.08 116.90 256 116.90M404.90 151.04C404.90 114.98 385.92 84.90 350.08 84.90H352L384 52.90V43.09H340.90L299.09 84.90H218.02L176 43.09H128V52.90L162.13 87.04C132.05 94.08 107.09 120.10 107.09 151.04V331.09C107.09 389.97 166.82 402.98 234.02 404.90L251.09 436.90H148.90V468.90H363.09V436.90H292.90L276.90 404.90C350.08 402.98 404.90 391.04 404.90 331.09zM404.90 151.04" />
      </SvgIcon>
    );
  })
);

Tram.displayName = 'Tram';

export { Tram };
export type { IconComponentProps } from '../types';
