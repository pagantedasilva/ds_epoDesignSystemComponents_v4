/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BugReport = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BugReportIcon" ref={ref} {...props}>
        <path d="M299.09 256V299.09H212.90V256zM299.09 171.09V212.90H212.90V171.09zM427.09 340.90V299.09H381.86Q383.36 288.21 383.78 276.90V256H426.88V212.90H384V192Q383.78 181.33 381.86 171.09H427.09V128H366.93C344.95 90.02 302.93 64 256 64A128 128 0 0 0 145.06 128H84.90V171.09H130.13Q128.21 181.33 128 192V212.90H84.90V256H128V276.90Q128.21 287.78 130.13 299.09H84.69V340.90H145.06A128 128 0 0 0 184.10 382.93L148.90 418.13L179.2 448L226.13 401.92A149.33 149.33 0 0 0 286.29 401.92L332.8 448L362.66 418.13L327.68 382.93A128 128 0 0 0 366.71 340.90zM427.09 340.90" />
      </SvgIcon>
    );
  })
);

BugReport.displayName = 'BugReport';

export { BugReport };
export type { IconComponentProps } from '../types';
