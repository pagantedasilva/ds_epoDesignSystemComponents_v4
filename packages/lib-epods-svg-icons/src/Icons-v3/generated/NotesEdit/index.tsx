/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NotesEdit = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NotesEditIcon" ref={ref} {...props}>
        <path d="M85.33 469.33H426.66A42.66 42.66 0 0 0 469.33 426.66V170.66A42.66 42.66 0 0 0 426.66 128H128L42.66 42.66V426.66C42.66 450.13 61.86 469.33 85.33 469.33M306.34 338.56A10.66 10.66 0 0 1 306.34 353.49L268.58 391.46A10.66 10.66 0 0 1 253.65 391.46L128 266.02V213.33H180.69zM224 213.33H384V256H266.66zM224 213.33" />
      </SvgIcon>
    );
  })
);

NotesEdit.displayName = 'NotesEdit';

export { NotesEdit };
export type { IconComponentProps } from '../types';
