/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Note = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NoteIcon" ref={ref} {...props}>
        <path d="M320.00 395.09V276.90H436.90zM468.90 299.09V128C468.90 104.96 449.92 85.97 427.09 85.97L84.90 84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09H340.90zM468.90 299.09" />
      </SvgIcon>
    );
  })
);

Note.displayName = 'Note';

export { Note };
export type { IconComponentProps } from '../types';
