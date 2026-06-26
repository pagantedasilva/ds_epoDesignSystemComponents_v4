/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CashCheck = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CashCheckIcon" ref={ref} {...props}>
        <path d="M64 384V128H284.16A128 128 0 0 0 277.33 170.66H149.33A42.66 42.66 0 0 1 106.66 213.33V298.66A42.66 42.66 0 0 1 149.33 341.33H362.66C362.66 317.86 381.86 298.66 405.33 298.66V297.38Q426.66 297.38 448 290.13V384zM256 320C219.73 319.36 192 292.26 192 256A63.57 63.57 0 0 1 280.32 196.90C286.08 220.37 295.68 242.56 319.36 264.32A64 64 0 0 1 256 320M461.44 250.24L378.88 167.04L350.08 196.26L320 165.97L378.66 106.66L491.30 220.16zM461.44 250.24" />
      </SvgIcon>
    );
  })
);

CashCheck.displayName = 'CashCheck';

export { CashCheck };
export type { IconComponentProps } from '../types';
