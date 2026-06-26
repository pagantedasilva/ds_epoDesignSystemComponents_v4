/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const SubdirectoryArrowLeft = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SubdirectoryArrowLeftIcon" ref={ref} {...props}>
        <path d="M235.09 320L264.96 290.13L188.16 212.90H384V427.09H427.09V171.09H188.16L264.96 94.08L235.09 64L107.09 192zM235.09 320" />
      </SvgIcon>
    );
  })
);

SubdirectoryArrowLeft.displayName = 'SubdirectoryArrowLeft';

export { SubdirectoryArrowLeft };
export type { IconComponentProps } from '../types';
