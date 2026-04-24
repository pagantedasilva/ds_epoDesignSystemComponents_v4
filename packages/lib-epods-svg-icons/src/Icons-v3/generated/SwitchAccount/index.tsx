/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SwitchAccount = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SwitchAccountIcon" ref={ref} {...props}>
        <path d="M85.33 384H42.66V85.33C42.66 61.86 61.86 42.66 85.33 42.66H384V85.33H85.33zM426.66 469.33H170.66A42.66 42.66 0 0 1 128 426.66V170.66C128 147.2 147.2 128 170.66 128H426.66A42.66 42.66 0 0 1 469.33 170.66V426.66A42.66 42.66 0 0 1 426.66 469.33M298.66 426.66A64 64 0 1 0 298.66 298.66A64 64 0 0 0 298.66 426.66M426.66 170.66H170.66V202.66C170.66 245.12 256 266.66 298.66 266.66S426.66 245.12 426.66 202.66zM426.66 170.66" />
      </SvgIcon>
    );
  })
);

SwitchAccount.displayName = 'SwitchAccount';

export { SwitchAccount };
export type { IconComponentProps } from '../types';
