/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FaultMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FaultModeIcon" ref={ref} {...props}>
        <path d="M298.66 448L256 490.66H85.33Q67.62 490.66 55.04 477.86Q42.24 465.70 42.45 448V192Q42.45 174.29 55.04 162.13Q67.62 149.33 85.54 149.33H234.45V85.33L320 170.66L234.66 256V192H85.33V448zM448 298.66V64Q448 46.29 435.41 34.13Q422.82 21.33 405.54 21.33H170.45Q153.17 21.33 140.58 34.13Q127.78 46.29 128 64V106.66H170.66V64H405.33V256H298.66V362.66H170.66V234.66H128V362.66Q128 380.37 140.58 392.96Q153.17 405.76 170.45 405.54H341.54z" />
      </SvgIcon>
    );
  })
);

FaultMode.displayName = 'FaultMode';

export { FaultMode };
export type { IconComponentProps } from '../types';
