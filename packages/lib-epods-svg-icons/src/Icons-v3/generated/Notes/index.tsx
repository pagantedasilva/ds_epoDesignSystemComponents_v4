/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Notes = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NotesIcon" ref={ref} {...props}>
        <path d="M416 437.33L384 469.33L352 437.33L320 469.33L288 437.33L256 469.33L224 437.33L192 469.33L160 437.33L128 469.33L96 437.33L64 469.33V42.66L96 74.66L128 42.66L160 74.66L192 42.66L224 74.66L256 42.66L288 74.66L320 42.66L352 74.66L384 42.66L416 74.66L448 42.66V469.33zM298.66 149.33H128V192H298.66zM384 234.66H128V277.33H384zM384 320H128V362.66H384zM384 320" />
      </SvgIcon>
    );
  })
);

Notes.displayName = 'Notes';

export { Notes };
export type { IconComponentProps } from '../types';
