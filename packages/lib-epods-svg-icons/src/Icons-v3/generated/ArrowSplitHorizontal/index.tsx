/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ArrowSplitHorizontal = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ArrowSplitHorizontalIcon" ref={ref} {...props}>
        <path d="M170.66 128H234.66V192H42.66V234.66H469.33V192H277.33V128H341.33L256 42.66zM256 469.33L170.66 384H234.66V320H42.66V277.33H469.33V320H277.33V384H341.33zM256 469.33" />
      </SvgIcon>
    );
  })
);

ArrowSplitHorizontal.displayName = 'ArrowSplitHorizontal';

export { ArrowSplitHorizontal };
export type { IconComponentProps } from '../types';
