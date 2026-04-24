/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const BookmarkOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BookmarkOutlineIcon" ref={ref} {...props}>
        <path d="M85.33 384H42.66V85.33C42.66 61.86 61.86 42.66 85.33 42.66H384V85.33H85.33zM426.66 469.33H170.66A42.66 42.66 0 0 1 128 426.66V170.66C128 147.2 147.2 128 170.66 128H426.66A42.66 42.66 0 0 1 469.33 170.66V426.66A42.66 42.66 0 0 1 426.66 469.33M362.66 426.66V320L341.33 336L320 320V426.66zM426.66 170.66H170.66V426.66H277.33V234.66L341.33 282.66L405.33 234.66V426.66H426.66zM426.66 170.66" />
      </SvgIcon>
    );
  })
);

BookmarkOutline.displayName = 'BookmarkOutline';

export { BookmarkOutline };
export type { IconComponentProps } from '../types';
