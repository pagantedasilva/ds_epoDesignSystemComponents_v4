/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Redo = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="RedoIcon" ref={ref} {...props}>
        <path d="M397.97 274.77L473.92 352V160H281.92L360 236.8A170.66 170.66 0 0 1 88 160L38.08 176A223.36 223.36 0 0 0 397.97 274.98M397.97 274.98" />
      </SvgIcon>
    );
  })
);

Redo.displayName = 'Redo';

export { Redo };
export type { IconComponentProps } from '../types';
