/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Inventory = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="InventoryIcon" ref={ref} {...props}>
        <path d="M426.66 469.33H85.33C64 469.33 42.66 450.13 42.66 426.66V362.45C42.66 347.09 51.84 333.86 64 326.40V85.33C64 61.86 87.46 42.66 106.66 42.66H405.33C424.53 42.66 448 61.86 448 85.33V326.40C460.16 333.86 469.33 347.09 469.33 362.45V426.66C469.33 450.13 448 469.33 426.66 469.33M405.33 85.33H106.66V320H405.33zM426.66 362.66H85.33V426.66H426.66zM192 256H320V213.33H192zM192 256" />
      </SvgIcon>
    );
  })
);

Inventory.displayName = 'Inventory';

export { Inventory };
export type { IconComponentProps } from '../types';
