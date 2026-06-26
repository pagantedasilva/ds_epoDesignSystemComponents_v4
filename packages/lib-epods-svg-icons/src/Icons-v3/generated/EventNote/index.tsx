/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EventNote = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EventNoteIcon" ref={ref} {...props}>
        <path d="M299.09 191.57V149.76H148.90V191.57zM404.90 85.76V319.57H107.09V85.76zM404.90 426.66C427.94 426.66 448 406.61 448 383.57V85.76C448 62.72 427.94 42.66 404.90 42.66H107.09A43.30 43.30 0 0 0 64 85.76V383.57C64 406.61 83.2 426.66 107.09 426.66H128V469.76H171.09V426.66H340.90V469.76H384V426.66zM363.09 277.76V234.66H148.90V277.76zM363.09 277.76" />
      </SvgIcon>
    );
  })
);

EventNote.displayName = 'EventNote';

export { EventNote };
export type { IconComponentProps } from '../types';
