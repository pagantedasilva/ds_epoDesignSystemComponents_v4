/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NewCommentOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NewCommentOutlineIcon" ref={ref} {...props}>
        <path d="M42.66 363.09V170.66C42.66 147.2 61.86 128 85.33 128H384L469.33 42.66V426.66A42.66 42.66 0 0 1 426.66 469.33H211.2A106.66 106.66 0 0 0 211.2 426.66H426.66V170.66H85.33V343.46A106.66 106.66 0 0 0 42.66 363.09M170.66 448A64 64 0 1 0 42.66 448A64 64 0 0 0 170.66 448M170.66 448" />
      </SvgIcon>
    );
  })
);

NewCommentOutline.displayName = 'NewCommentOutline';

export { NewCommentOutline };
export type { IconComponentProps } from '../types';
