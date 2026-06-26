/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LowPriority = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LowPriorityIcon" ref={ref} {...props}>
        <path d="M43.09 267.09C43.09 343.04 104.96 404.90 180.90 404.90H256V363.09H180.90A96 96 0 0 1 180.90 171.09H192V212.90L256 148.90L192 84.90V128H180.90A138.66 138.66 0 0 0 43.09 267.09M299.09 171.09H468.90V128H299.09zM299.09 288H468.90V244.90H299.09zM299.09 404.90H468.90V363.09H299.09zM299.09 404.90" />
      </SvgIcon>
    );
  })
);

LowPriority.displayName = 'LowPriority';

export { LowPriority };
export type { IconComponentProps } from '../types';
