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
        <path d="M42.66 341.76V149.33C42.66 125.86 61.86 106.66 85.33 106.66H384L469.33 21.33V405.33A42.66 42.66 0 0 1 426.66 448H211.2A106.66 106.66 0 0 0 211.2 405.33H426.66V149.33H85.33V322.13A106.66 106.66 0 0 0 42.66 341.76M170.66 426.66A64 64 0 1 0 42.66 426.66A64 64 0 0 0 170.66 426.66M170.66 426.66" />
      </SvgIcon>
    );
  })
);

NewCommentOutline.displayName = 'NewCommentOutline';

export { NewCommentOutline };
export type { IconComponentProps } from '../types';
