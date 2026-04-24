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
        <path d="M43.09 278.18C43.09 354.13 104.96 416 180.90 416H256.00V374.18H180.90A96 96 0 0 1 180.90 182.18H192.00V224L256.00 160L192.00 96V139.09H180.90A138.66 138.66 0 0 0 43.09 278.18M299.09 182.18H468.90V139.09H299.09zM299.09 299.09H468.90V256H299.09zM299.09 416H468.90V374.18H299.09zM299.09 416" />
      </SvgIcon>
    );
  })
);

LowPriority.displayName = 'LowPriority';

export { LowPriority };
export type { IconComponentProps } from '../types';
