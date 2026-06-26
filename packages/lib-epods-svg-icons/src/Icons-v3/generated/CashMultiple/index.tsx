/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CashMultiple = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CashMultipleIcon" ref={ref} {...props}>
        <path d="M106.66 384H490.66V128H106.66zM298.66 320A64 64 0 1 0 298.66 192A64 64 0 0 0 298.66 320M192 341.33A42.66 42.66 0 0 0 149.33 298.66V213.33A42.66 42.66 0 0 0 192 170.66H405.33C405.33 194.13 424.53 213.33 448 213.33V298.66A42.66 42.66 0 0 0 405.33 341.33zM21.33 298.66H64V85.33H405.33V42.66H21.33zM21.33 298.66" />
      </SvgIcon>
    );
  })
);

CashMultiple.displayName = 'CashMultiple';

export { CashMultiple };
export type { IconComponentProps } from '../types';
