/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MusicNote = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MusicNoteIcon" ref={ref} {...props}>
        <path d="M256 448H384V363.09H299.09V148.90C299.09 101.97 260.05 64 212.90 64A85.33 85.33 0 0 0 128 148.90C128 195.84 165.97 235.09 212.90 235.09C228.90 235.09 242.98 229.97 256 222.93zM256 448" />
      </SvgIcon>
    );
  })
);

MusicNote.displayName = 'MusicNote';

export { MusicNote };
export type { IconComponentProps } from '../types';
