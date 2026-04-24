/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CommentTextOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CommentTextOutlineIcon" ref={ref} {...props}>
        <path d="M192 42.66A21.33 21.33 0 0 0 170.66 64V128H85.33A42.66 42.66 0 0 0 42.66 170.66V426.66C42.66 450.13 61.86 469.33 85.33 469.33H426.66A42.66 42.66 0 0 0 469.33 426.66V170.66A42.66 42.66 0 0 0 426.66 128H296.53L217.6 48.85Q210.98 42.66 202.66 42.66zM213.33 170.66V104.96L279.04 170.66H426.66V426.66H85.33V170.66zM128 362.66H384V320H128zM128 277.33H320V234.66H128zM128 277.33" />
      </SvgIcon>
    );
  })
);

CommentTextOutline.displayName = 'CommentTextOutline';

export { CommentTextOutline };
export type { IconComponentProps } from '../types';
