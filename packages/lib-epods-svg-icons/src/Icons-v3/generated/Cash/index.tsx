/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Cash = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CashIcon" ref={ref} {...props}>
        <path d="M64 384H448V128H64zM256 320A64 64 0 1 0 256 192A64 64 0 0 0 256 320M149.33 341.33A42.66 42.66 0 0 0 106.66 298.66V213.33A42.66 42.66 0 0 0 149.33 170.66H362.66C362.66 194.13 381.86 213.33 405.33 213.33V298.66A42.66 42.66 0 0 0 362.66 341.33zM149.33 341.33" />
      </SvgIcon>
    );
  })
);

Cash.displayName = 'Cash';

export { Cash };
export type { IconComponentProps } from '../types';
