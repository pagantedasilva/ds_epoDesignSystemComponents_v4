/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DoneAll = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DoneAllIcon" ref={ref} {...props}>
        <path d="M8.96 226.13L38.82 256L158.08 136.96L128 107.09zM474.02 392.96L504.96 363.09L248.96 107.09L129.06 225.92L160 256L248.96 167.04zM384 363.09L248.96 226.98L219.09 256.85L353.92 392.96zM384 363.09" />
      </SvgIcon>
    );
  })
);

DoneAll.displayName = 'DoneAll';

export { DoneAll };
export type { IconComponentProps } from '../types';
