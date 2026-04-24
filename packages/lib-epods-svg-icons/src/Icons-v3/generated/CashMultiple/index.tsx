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
        <path d="M106.66 426.66H490.66V170.66H106.66zM298.66 362.66A64 64 0 1 0 298.66 234.66A64 64 0 0 0 298.66 362.66M192 384A42.66 42.66 0 0 0 149.33 341.33V256A42.66 42.66 0 0 0 192 213.33H405.33C405.33 236.8 424.53 256 448 256V341.33A42.66 42.66 0 0 0 405.33 384zM21.33 341.33H64V128H405.33V85.33H21.33zM21.33 341.33" />
      </SvgIcon>
    );
  })
);

CashMultiple.displayName = 'CashMultiple';

export { CashMultiple };
export type { IconComponentProps } from '../types';
