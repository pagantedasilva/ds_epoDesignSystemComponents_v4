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
        <path d="M267.09 340.90A224 224 0 0 0 478.93 187.09L429.01 171.09A170.66 170.66 0 0 1 157.01 247.89L235.09 171.09H43.09V363.09L119.04 286.08A224 224 0 0 0 267.09 340.90M267.09 340.90" />
      </SvgIcon>
    );
  })
);

Undo.displayName = 'Undo';

export { Undo };
export type { IconComponentProps } from '../types';
