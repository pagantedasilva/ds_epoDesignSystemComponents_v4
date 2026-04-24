/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DateRange = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DateRangeIcon" ref={ref} {...props}>
        <path d="M404.90 84.90V320.00H107.09V84.90zM404.90 427.09C427.94 427.09 448 407.04 448 384.00V84.90C448 62.08 427.94 43.09 404.90 43.09H107.09A42.66 42.66 0 0 0 64 84.90V384.00C64 407.04 83.2 427.09 107.09 427.09H128V468.90H171.09V427.09H340.90V468.90H384V427.09zM363.09 276.90V235.09H320V276.90zM276.90 276.90V235.09H235.09V276.90zM192 276.90V235.09H148.90V276.90zM192 276.90" />
      </SvgIcon>
    );
  })
);

DateRange.displayName = 'DateRange';

export { DateRange };
export type { IconComponentProps } from '../types';
