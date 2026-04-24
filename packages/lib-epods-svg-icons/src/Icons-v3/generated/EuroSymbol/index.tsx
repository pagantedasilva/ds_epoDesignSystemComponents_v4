/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EuroSymbol = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EuroSymbolIcon" ref={ref} {...props}>
        <path d="M320 116.90C354.98 116.90 386.13 129.92 410.02 151.04L448 113.06A192 192 0 0 0 139.09 192H64V235.09H129.06Q127.78 245.33 128 256Q127.78 266.66 129.06 276.90H64V320H139.09A192 192 0 0 0 448 398.93L410.02 360.96A137.38 137.38 0 0 1 196.90 320H320V276.90H183.04Q181.12 266.66 180.90 256A149.33 149.33 0 0 1 183.04 235.09H320V192H196.90A138.66 138.66 0 0 1 320 116.90M320 116.90" />
      </SvgIcon>
    );
  })
);

EuroSymbol.displayName = 'EuroSymbol';

export { EuroSymbol };
export type { IconComponentProps } from '../types';
