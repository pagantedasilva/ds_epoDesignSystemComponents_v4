/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SimCard = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SimCardIcon" ref={ref} {...props}>
        <path d="M363.09 192.00V276.90H320V192.00zM276.90 235.09V276.90H235.09V235.09zM276.90 107.09V192.00H235.09V107.09zM192 192.00V276.90H148.90V192.00zM363.09 107.09V148.90H320V107.09zM192 107.09V148.90H148.90V107.09zM426.02 427.09L427.09 84.90C427.09 62.08 407.04 43.09 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90V340.90L212.90 468.90H384C407.04 468.90 426.02 449.92 426.02 427.09M426.02 427.09" />
      </SvgIcon>
    );
  })
);

SimCard.displayName = 'SimCard';

export { SimCard };
export type { IconComponentProps } from '../types';
