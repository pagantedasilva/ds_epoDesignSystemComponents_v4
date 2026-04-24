/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SimCardAlert = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SimCardAlertIcon" ref={ref} {...props}>
        <path d="M276.90 235.09V340.90H235.09V235.09zM276.90 148.90V192.00H235.09V148.90zM384 468.90C407.04 468.90 427.09 449.92 427.09 427.09V84.90C427.09 62.08 407.04 43.09 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90L85.97 340.90L212.90 468.90zM384 468.90" />
      </SvgIcon>
    );
  })
);

SimCardAlert.displayName = 'SimCardAlert';

export { SimCardAlert };
export type { IconComponentProps } from '../types';
