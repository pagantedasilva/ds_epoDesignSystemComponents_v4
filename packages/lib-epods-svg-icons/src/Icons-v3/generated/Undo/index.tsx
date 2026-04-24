/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Undo = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="UndoIcon" ref={ref} {...props}>
        <path d="M262.08 329.81A224 224 0 0 0 473.92 176L424 160A170.66 170.66 0 0 1 152 236.8L230.08 160H38.08V352L114.02 274.98A224 224 0 0 0 262.08 329.81M262.08 329.81" />
      </SvgIcon>
    );
  })
);

Undo.displayName = 'Undo';

export { Undo };
export type { IconComponentProps } from '../types';
