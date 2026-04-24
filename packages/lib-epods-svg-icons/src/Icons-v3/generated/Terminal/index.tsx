/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Terminal = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="TerminalIcon" ref={ref} {...props}>
        <path d="M426.66 426.66H85.33A42.66 42.66 0 0 1 42.66 384V128C42.66 104.53 61.86 85.33 85.33 85.33H426.66A42.66 42.66 0 0 1 469.33 128V384A42.66 42.66 0 0 1 426.66 426.66M426.66 128H85.33V341.33H426.66zM384 149.33H256V192H384zM160 149.33L129.92 179.41L184.96 234.66L129.49 289.92L160 320L245.33 234.66zM160 149.33" />
      </SvgIcon>
    );
  })
);

Terminal.displayName = 'Terminal';

export { Terminal };
export type { IconComponentProps } from '../types';
