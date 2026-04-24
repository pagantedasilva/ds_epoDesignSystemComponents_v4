/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ProcedureHelp = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ProcedureHelpIcon" ref={ref} {...props}>
        <path d="M384 469.33A42.66 42.66 0 0 0 426.66 426.66V85.33A42.66 42.66 0 0 0 384 42.66H128A42.66 42.66 0 0 0 85.33 85.33V426.66A42.66 42.66 0 0 0 128 469.33zM384 426.66H128V85.33H384zM234.66 128H277.33V170.66H234.66zM256 384A85.33 85.33 0 0 1 170.66 298.66H213.33A42.66 42.66 0 1 0 298.66 298.66C298.66 256 234.66 261.33 234.66 192H277.33C277.33 240 341.33 245.33 341.33 298.66A85.33 85.33 0 0 1 256 384M256 384" />
      </SvgIcon>
    );
  })
);

ProcedureHelp.displayName = 'ProcedureHelp';

export { ProcedureHelp };
export type { IconComponentProps } from '../types';
