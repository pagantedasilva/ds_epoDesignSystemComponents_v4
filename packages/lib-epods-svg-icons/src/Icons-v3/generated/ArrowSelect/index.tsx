/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowSelect = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowSelectIcon" ref={ref} {...props}>
        <path d="M73.17 438.82L226.13 73.17H246.18L299.94 212.05L438.82 265.81V285.65zM73.17 438.82" />
      </SvgIcon>
    );
  })
);

ArrowSelect.displayName = 'ArrowSelect';

export { ArrowSelect };
export type { IconComponentProps } from '../types';
