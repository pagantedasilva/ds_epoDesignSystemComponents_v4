/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NoteAdd = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NoteAddIcon" ref={ref} {...props}>
        <path d="M276.90 320.00H395.09L276.90 436.90zM340.90 171.09V212.90H276.90V276.90H235.09V212.90H171.09V171.09H235.09V107.09H276.90V171.09zM299.09 468.90L427.09 340.90V84.90C427.09 62.08 407.04 43.09 384 43.09H128A42.66 42.66 0 0 0 84.90 84.90L85.97 427.09C85.97 449.92 105.17 468.90 128 468.90zM299.09 468.90" />
      </SvgIcon>
    );
  })
);

NoteAdd.displayName = 'NoteAdd';

export { NoteAdd };
export type { IconComponentProps } from '../types';
